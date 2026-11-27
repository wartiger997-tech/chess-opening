// @ts-nocheck
import pg from 'pg';
import { courses } from '../data/curriculum.js';
import { Chess } from 'chess.js';

const { Pool } = pg;

let pool;

function getPool() {
	if (pool) return pool;
	const connectionString = process.env.DATABASE_URL;
	if (!connectionString) {
		throw new Error('DATABASE_URL is required. Add your Neon connection string to the environment.');
	}
	pool = new Pool({
		connectionString,
		max: Number(process.env.DATABASE_POOL_MAX || 5),
		idleTimeoutMillis: 30_000,
		connectionTimeoutMillis: 10_000,
		ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false }
	});
	pool.on('error', (err) => console.error('[postgres] pool error', err));
	return pool;
}

function toPlaceholders(sql) {
	let i = 0;
	return sql.replace(/\?/g, () => `$${++i}`);
}

/** Small better-sqlite3-like facade over node-postgres. */
export const db = {
	prepare(sql) {
		const text = toPlaceholders(sql);
		return {
			async get(...args) {
				const result = await getPool().query(text, args);
				return result.rows[0];
			},
			async all(...args) {
				const result = await getPool().query(text, args);
				return result.rows;
			},
			async run(...args) {
				const result = await getPool().query(text, args);
				return { changes: result.rowCount ?? 0, rows: result.rows };
			}
		};
	},
	async exec(sql) {
		return getPool().query(sql);
	}
};

export async function withTransaction(fn) {
	const client = await getPool().connect();
	try {
		await client.query('BEGIN');
		const result = await fn(client);
		await client.query('COMMIT');
		return result;
	} catch (error) {
		await client.query('ROLLBACK');
		throw error;
	} finally {
		client.release();
	}
}

const SCHEMA = `
	CREATE TABLE IF NOT EXISTS users (
		id TEXT PRIMARY KEY,
		email TEXT UNIQUE NOT NULL,
		password_hash TEXT NOT NULL,
		display_name TEXT NOT NULL,
		plan TEXT NOT NULL DEFAULT 'free',
		created_at BIGINT NOT NULL
	);
	CREATE TABLE IF NOT EXISTS sessions (
		token_hash TEXT PRIMARY KEY,
		user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
		expires_at BIGINT NOT NULL
	);
	CREATE TABLE IF NOT EXISTS courses (
		id TEXT PRIMARY KEY,
		slug TEXT UNIQUE NOT NULL,
		title TEXT NOT NULL,
		description TEXT NOT NULL,
		side TEXT NOT NULL,
		author_name TEXT NOT NULL,
		author_title TEXT NOT NULL,
		country TEXT NOT NULL,
		fen TEXT NOT NULL,
		is_free INTEGER NOT NULL DEFAULT 1,
		is_community INTEGER NOT NULL DEFAULT 0,
		line_count INTEGER NOT NULL,
		created_at BIGINT NOT NULL
	);
	CREATE TABLE IF NOT EXISTS lines (
		id TEXT PRIMARY KEY,
		course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
		name TEXT NOT NULL,
		moves_json TEXT NOT NULL,
		note TEXT NOT NULL DEFAULT '',
		sort_order INTEGER NOT NULL
	);
	CREATE TABLE IF NOT EXISTS progress (
		visitor_id TEXT NOT NULL,
		line_id TEXT NOT NULL,
		stage INTEGER NOT NULL DEFAULT 0,
		ease REAL NOT NULL DEFAULT 2.5,
		interval_days REAL NOT NULL DEFAULT 0,
		due_at BIGINT NOT NULL DEFAULT 0,
		reps INTEGER NOT NULL DEFAULT 0,
		lapses INTEGER NOT NULL DEFAULT 0,
		updated_at BIGINT NOT NULL,
		PRIMARY KEY (visitor_id, line_id)
	);
	CREATE TABLE IF NOT EXISTS upvotes (
		visitor_id TEXT NOT NULL,
		course_id TEXT NOT NULL,
		created_at BIGINT NOT NULL,
		PRIMARY KEY (visitor_id, course_id)
	);
	CREATE INDEX IF NOT EXISTS idx_lines_course ON lines(course_id);
	CREATE INDEX IF NOT EXISTS idx_progress_visitor ON progress(visitor_id, due_at);
`;

function fenFor(course) {
	const chess = new Chess();
	const line = course.lines[0];
	const upto = Math.min(8, line.moves.length);
	for (let i = 0; i < upto; i++) chess.move(line.moves[i]);
	return chess.fen();
}

let seedPromise;
export async function ensureSeeded() {
	if (!seedPromise) {
		seedPromise = seed().catch((error) => {
			seedPromise = undefined;
			throw error;
		});
	}
	return seedPromise;
}

async function seed() {
	await db.exec(SCHEMA);
	await db.exec("ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free'");
	const row = await db.prepare('SELECT COUNT(*)::int AS n FROM courses').get();
	if (row.n > 0) return;

	const now = Date.now();
	await withTransaction(async (client) => {
		// Serialize first-request seeding across serverless instances.
		await client.query('SELECT pg_advisory_xact_lock(918273)');
		for (const c of courses) {
			const id = c.slug;
			await client.query(
				`INSERT INTO courses (id, slug, title, description, side, author_name, author_title, country, fen, is_free, is_community, line_count, created_at)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
				 ON CONFLICT (id) DO NOTHING`,
				[id, c.slug, c.title, c.description, c.side, c.author, c.authorTitle, c.country, fenFor(c), c.isFree ? 1 : 0, 0, c.lines.length, now]
			);
			for (const [li, l] of c.lines.entries()) {
				await client.query(
					`INSERT INTO lines (id, course_id, name, moves_json, note, sort_order) VALUES ($1, $2, $3, $4, $5, $6)
				 ON CONFLICT (id) DO NOTHING`,
					[`${id}-${li + 1}`, id, l.name, JSON.stringify(l.moves), l.note || '', li]
				);
			}
		}

		// A handful of community-authored variants so the community page is not empty.
		const communitySeeds = courses.slice(30, 36);
		for (const [i, c] of communitySeeds.entries()) {
			const id = `community-${i + 1}`;
			const slug = `${c.slug}-community`;
			await client.query(
				`INSERT INTO courses (id, slug, title, description, side, author_name, author_title, country, fen, is_free, is_community, line_count, created_at)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 1, 1, $10, $11)
				 ON CONFLICT (id) DO NOTHING`,
				[id, slug, `${c.title} — Community`, c.description, c.side, ['A. Silva', 'M. Chen', 'J. Okafor', 'S. Patel', 'L. Novak', 'R. Haddad'][i], 'Player', c.country, fenFor(c), c.lines.length, now - i * 1000]
			);
			for (const [li, l] of c.lines.entries()) {
				await client.query(
					`INSERT INTO lines (id, course_id, name, moves_json, note, sort_order) VALUES ($1, $2, $3, $4, $5, $6)
				 ON CONFLICT (id) DO NOTHING`,
					[`${id}-${li + 1}`, id, l.name, JSON.stringify(l.moves), l.note || '', li]
				);
			}
		}
	});
	console.log(`Seeded ${courses.length} courses / ${courses.reduce((n, c) => n + c.lines.length, 0)} lines into Neon/Postgres`);
}

export async function getCourses({ community = false } = {}) {
	await ensureSeeded();
	return db.prepare('SELECT * FROM courses WHERE is_community = $1 ORDER BY created_at ASC').all(community ? 1 : 0);
}

export async function getCourse(idOrSlug) {
	await ensureSeeded();
	return db.prepare('SELECT * FROM courses WHERE id = $1 OR slug = $2 LIMIT 1').get(idOrSlug, idOrSlug);
}

export async function getLines(courseId) {
	await ensureSeeded();
	return db.prepare('SELECT * FROM lines WHERE course_id = $1 ORDER BY sort_order ASC').all(courseId);
}

export async function getLine(courseId, lineId) {
	await ensureSeeded();
	return db.prepare('SELECT * FROM lines WHERE course_id = $1 AND id = $2 LIMIT 1').get(courseId, lineId);
}

export async function getProgress(visitorId, lineId) {
	return db.prepare('SELECT * FROM progress WHERE visitor_id = $1 AND line_id = $2').get(visitorId, lineId);
}

export async function getCourseProgress(visitorId, courseId) {
	await ensureSeeded();
	return db.prepare(`
		SELECT COUNT(*)::int AS total,
			COALESCE(SUM(CASE WHEN p.stage >= 5 THEN 1 ELSE 0 END), 0)::int AS mastered,
			COALESCE(SUM(CASE WHEN p.reps > 0 THEN 1 ELSE 0 END), 0)::int AS started
		FROM lines l
		LEFT JOIN progress p ON p.line_id = l.id AND p.visitor_id = $1
		WHERE l.course_id = $2
	`).get(visitorId, courseId);
}

export async function getDueLines(visitorId, limit = 30) {
	await ensureSeeded();
	return db.prepare(`
		SELECT p.*, l.name AS line_name, l.course_id, c.title AS course_title, c.slug AS course_slug
		FROM progress p
		JOIN lines l ON l.id = p.line_id
		JOIN courses c ON c.id = l.course_id
		WHERE p.visitor_id = $1 AND p.due_at <= $2 AND p.stage < 5
		ORDER BY p.due_at ASC
		LIMIT $3
	`).all(visitorId, Math.floor(Date.now() / 1000), limit);
}

export async function upsertProgress(visitorId, lineId, { stage, ease, intervalDays, dueAt, reps, lapses }) {
	const now = Math.floor(Date.now() / 1000);
	await db.prepare(`
		INSERT INTO progress (visitor_id, line_id, stage, ease, interval_days, due_at, reps, lapses, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		ON CONFLICT(visitor_id, line_id) DO UPDATE SET
			stage = excluded.stage, ease = excluded.ease, interval_days = excluded.interval_days,
			due_at = excluded.due_at, reps = excluded.reps, lapses = excluded.lapses, updated_at = excluded.updated_at
	`).run(visitorId, lineId, stage, ease, intervalDays, dueAt, reps, lapses, now);
}

export async function createCommunityCourse(input) {
	await ensureSeeded();
	const id = input.id;
	const now = Date.now();
	await withTransaction(async (client) => {
		await client.query(
			`INSERT INTO courses (id, slug, title, description, side, author_name, author_title, country, fen, is_free, is_community, line_count, created_at)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 1, 1, $10, $11)
				 ON CONFLICT (id) DO NOTHING`,
			[id, input.slug, input.title, input.description, input.side, input.authorName, 'Player', 'xx', input.fen, input.lines.length, now]
		);
		for (const [i, l] of input.lines.entries()) {
			await client.query(
				`INSERT INTO lines (id, course_id, name, moves_json, note, sort_order) VALUES ($1, $2, $3, $4, $5, $6)
				 ON CONFLICT (id) DO NOTHING`,
				[`${id}-${i + 1}`, id, l.name || `Line ${i + 1}`, JSON.stringify(l.moves), '', i]
			);
		}
	});
	return { id, slug: input.slug };
}

export async function getUpvoteCounts() {
	await ensureSeeded();
	const rows = await db.prepare('SELECT course_id, COUNT(*)::int AS n FROM upvotes GROUP BY course_id').all();
	return Object.fromEntries(rows.map((r) => [r.course_id, r.n]));
}

export async function toggleUpvote(visitorId, courseId) {
	await ensureSeeded();
	const existing = await db.prepare('SELECT 1 FROM upvotes WHERE visitor_id = $1 AND course_id = $2').get(visitorId, courseId);
	if (existing) {
		await db.prepare('DELETE FROM upvotes WHERE visitor_id = $1 AND course_id = $2').run(visitorId, courseId);
		return false;
	}
	await db.prepare('INSERT INTO upvotes (visitor_id, course_id, created_at) VALUES ($1, $2, $3)').run(visitorId, courseId, Date.now());
	return true;
}

export async function hasUpvoted(visitorId, courseId) {
	return !!(await db.prepare('SELECT 1 FROM upvotes WHERE visitor_id = $1 AND course_id = $2').get(visitorId, courseId));
}

export async function getVisitorStats(visitorId) {
	await ensureSeeded();
	return db.prepare(`
		SELECT
			COUNT(*)::int AS started,
			COALESCE(SUM(CASE WHEN stage >= 5 THEN 1 ELSE 0 END), 0)::int AS mastered,
			COALESCE(SUM(reps), 0)::int AS reps,
			COALESCE(SUM(CASE WHEN due_at <= $1 AND stage < 5 THEN 1 ELSE 0 END), 0)::int AS due
		FROM progress WHERE visitor_id = $2
	`).get(Math.floor(Date.now() / 1000), visitorId);
}

export async function getRecentProgress(visitorId, limit = 8) {
	await ensureSeeded();
	return db.prepare(`
		SELECT p.*, l.name AS line_name, l.course_id, c.title AS course_title, c.slug AS course_slug, c.side
		FROM progress p
		JOIN lines l ON l.id = p.line_id
		JOIN courses c ON c.id = l.course_id
		WHERE p.visitor_id = $1
		ORDER BY p.updated_at DESC
		LIMIT $2
	`).all(visitorId, limit);
}

export async function pingDatabase() {
	await db.prepare('SELECT 1 AS ok').get();
	return true;
}
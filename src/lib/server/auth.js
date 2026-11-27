// @ts-nocheck
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { db } from './db.js';

export function hashPassword(password) {
	const salt = randomBytes(16).toString('hex');
	const hash = scryptSync(password, salt, 64).toString('hex');
	return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
	const [salt, hash] = stored.split(':');
	if (!salt || !hash) return false;
	const actual = scryptSync(password, salt, 64);
	const expected = Buffer.from(hash, 'hex');
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function createSession(userId) {
	const token = randomBytes(32).toString('hex');
	const tokenHash = createHash('sha256').update(token).digest('hex');
	const expires = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30;
	await db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)').run(tokenHash, userId, expires);
	return { token, expires };
}

export async function destroySession(token) {
	if (!token) return;
	const tokenHash = createHash('sha256').update(token).digest('hex');
	await db.prepare('DELETE FROM sessions WHERE token_hash = $1').run(tokenHash);
}

export async function userForToken(token) {
	if (!token) return null;
	const tokenHash = createHash('sha256').update(token).digest('hex');
	const row = await db.prepare(`
		SELECT u.id, u.email, u.display_name, u.plan FROM sessions s
		JOIN users u ON u.id = s.user_id
		WHERE s.token_hash = $1 AND s.expires_at > $2
	`).get(tokenHash, Math.floor(Date.now() / 1000));
	return row ? { id: row.id, email: row.email, displayName: row.display_name, plan: row.plan || 'free' } : null;
}

export async function createUser(email, password, displayName, plan = 'free') {
	const id = `u_${randomBytes(8).toString('hex')}`;
	const hash = hashPassword(password);
	const cleanEmail = email.toLowerCase().trim();
	const cleanName = displayName.trim();
	await db.prepare('INSERT INTO users (id, email, password_hash, display_name, plan, created_at) VALUES ($1, $2, $3, $4, $5, $6)')
		.run(id, cleanEmail, hash, cleanName, plan, Date.now());
	return { id, email: cleanEmail, displayName: cleanName, plan };
}

export async function findUser(email) {
	return db.prepare('SELECT * FROM users WHERE email = $1').get(email.toLowerCase().trim());
}
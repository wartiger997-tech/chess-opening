// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import { Chess } from 'chess.js';
import { createCommunityCourse } from '$lib/server/db.js';

function slugify(s) {
	return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'course';
}

export const actions = {
	create: async ({ request, locals }) => {
		const form = await request.formData();
		const title = String(form.get('title') || '').trim();
		const description = String(form.get('description') || '').trim();
		const side = String(form.get('side') || 'w');
		const pgn = String(form.get('pgn') || '');
		if (title.length < 3) return fail(400, { error: 'Give your course a title of at least 3 characters.', title, description, pgn, side });
		if (!pgn.trim()) return fail(400, { error: 'Paste at least one PGN line.', title, description, pgn, side });

		const blocks = pgn.split(/\n\s*\n|^\s*---\s*$/m).map((b) => b.trim()).filter(Boolean);
		const lines = [];
		for (const block of blocks) {
			const chess = new Chess();
			try {
				chess.loadPgn(block);
			} catch {
				return fail(400, { error: 'One of the PGN blocks is not valid. Check the moves and try again.', title, description, pgn, side });
			}
			const moves = chess.history({ verbose: true }).map((m) => m.san);
			if (moves.length) lines.push({ name: `Line ${lines.length + 1}`, moves, note: '' });
		}
		if (lines.length === 0) return fail(400, { error: 'No legal moves found in that PGN.', title, description, pgn, side });

		const id = `community-${Date.now().toString(36)}`;
		const slug = `${slugify(title)}-${id.slice(-4)}`;
		const preview = new Chess();
		const upto = Math.min(8, lines[0].moves.length);
		for (let i = 0; i < upto; i++) preview.move(lines[0].moves[i]);
		await createCommunityCourse({
			id,
			slug,
			title,
			description: description || 'A community repertoire shared by a player.',
			side,
			authorName: locals.user?.displayName || 'Guest Player',
			fen: preview.fen(),
			lines
		});
		redirect(303, `/opening/${slug}`);
	}
};
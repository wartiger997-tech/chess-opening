// @ts-nocheck
import { json } from '@sveltejs/kit';
import { ensureSeeded, pingDatabase } from '$lib/server/db.js';

export async function GET() {
	try {
		await ensureSeeded();
		await pingDatabase();
		return json({ ok: true, db: 'up', time: new Date().toISOString() });
	} catch (error) {
		return json({ ok: false, db: 'down', error: String(error) }, { status: 500 });
	}
}
// @ts-nocheck
import { json } from '@sveltejs/kit';
import { getLine, getProgress, upsertProgress } from '$lib/server/db.js';

const INTERVALS = [1, 3, 7, 14, 30, 60];

export async function POST({ request, locals }) {
	const body = await request.json().catch(() => null);
	if (!body || !body.courseId || !body.lineId) return json({ error: 'courseId and lineId are required' }, { status: 400 });
	const line = await getLine(body.courseId, body.lineId);
	if (!line) return json({ error: 'Line not found' }, { status: 404 });

	const prev = await getProgress(locals.visitorId, body.lineId);
	const mistakes = Math.max(0, Number(body.mistakes) || 0);
	let stage = prev?.stage || 0;
	let ease = prev?.ease || 2.5;
	let lapses = prev?.lapses || 0;
	let reps = (prev?.reps || 0) + 1;

	if (mistakes === 0) {
		stage = Math.min(5, stage + 1);
	} else {
		stage = Math.max(0, stage - 1);
		lapses += 1;
		ease = Math.max(1.3, ease - 0.2);
	}
	const intervalDays = mistakes === 0 ? INTERVALS[Math.min(stage, INTERVALS.length - 1)] : 1;
	const dueAt = Math.floor(Date.now() / 1000) + intervalDays * 86400;

	await upsertProgress(locals.visitorId, body.lineId, {
		stage,
		ease,
		intervalDays,
		dueAt,
		reps,
		lapses
	});

	return json({ ok: true, stage, intervalDays, dueAt });
}
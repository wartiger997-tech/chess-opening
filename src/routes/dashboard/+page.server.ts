// @ts-nocheck
import { getDueLines, getRecentProgress, getVisitorStats } from '$lib/server/db.js';

export async function load({ locals }) {
	const stats = await getVisitorStats(locals.visitorId);
	const recent = await getRecentProgress(locals.visitorId, 12);
	const due = await getDueLines(locals.visitorId, 6);
	const days = new Set(recent.map((r) => new Date(r.updated_at * 1000).toDateString()));
	let streak = 0;
	const cursor = new Date();
	while (days.has(cursor.toDateString())) {
		streak += 1;
		cursor.setDate(cursor.getDate() - 1);
	}
	return { stats, recent, due, streak, user: locals.user };
}
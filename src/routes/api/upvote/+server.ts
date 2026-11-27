// @ts-nocheck
import { json } from '@sveltejs/kit';
import { getCourse, toggleUpvote, getUpvoteCounts } from '$lib/server/db.js';

export async function POST({ request, locals }) {
	const body = await request.json().catch(() => null);
	if (!body?.courseId) return json({ error: 'courseId required' }, { status: 400 });
	const course = await getCourse(body.courseId);
	if (!course) return json({ error: 'Course not found' }, { status: 404 });
	const voted = await toggleUpvote(locals.visitorId, body.courseId);
	const counts = await getUpvoteCounts();
	return json({ voted, upvotes: counts[body.courseId] || 0 });
}
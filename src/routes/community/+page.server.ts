// @ts-nocheck
import { getCourses, getUpvoteCounts, hasUpvoted } from '$lib/server/db.js';

export async function load({ locals }) {
	const courses = await getCourses({ community: true });
	const counts = await getUpvoteCounts();
	const voted = {};
	for (const c of courses) voted[c.id] = await hasUpvoted(locals.visitorId, c.id);
	return { courses: courses.map((c) => ({ ...c, upvotes: counts[c.id] || 0, voted: voted[c.id] })), user: locals.user };
}
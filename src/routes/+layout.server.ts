// @ts-nocheck
import { getCourses, getCourseProgress } from '$lib/server/db.js';

export async function load({ locals }) {
	const courses = await getCourses();
	const progress = {};
	if (locals.visitorId) {
		for (const c of courses) progress[c.id] = await getCourseProgress(locals.visitorId, c.id);
	}
	return { courses, progress, user: locals.user };
}
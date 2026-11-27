// @ts-nocheck
import { error } from '@sveltejs/kit';
import { getCourse, getLines, getCourseProgress, getProgress } from '$lib/server/db.js';

export async function load({ params, locals }) {
	const course = await getCourse(params.slug);
	if (!course) error(404, 'Course not found');
	const lines = (await getLines(course.id)).map((l) => ({ ...l, moves: JSON.parse(l.moves_json) }));
	const progress = await getCourseProgress(locals.visitorId, course.id);
	const lineProgress = {};
	for (const l of lines) lineProgress[l.id] = await getProgress(locals.visitorId, l.id);
	return { course, lines, progress, lineProgress, user: locals.user };
}
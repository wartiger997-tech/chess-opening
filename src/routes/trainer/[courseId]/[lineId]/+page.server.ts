// @ts-nocheck
import { error } from '@sveltejs/kit';
import { getCourse, getLine, getLines } from '$lib/server/db.js';

export async function load({ params, locals }) {
	const course = await getCourse(params.courseId);
	if (!course) error(404, 'Course not found');
	const line = await getLine(course.id, params.lineId);
	if (!line) error(404, 'Line not found');
	const lines = await getLines(course.id);
	const idx = lines.findIndex((l) => l.id === line.id);
	return {
		course,
		line: { ...line, moves: JSON.parse(line.moves_json) },
		nextLine: lines[idx + 1] || null,
		index: idx,
		total: lines.length,
		user: locals.user
	};
}
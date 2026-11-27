// @ts-nocheck
import { error } from '@sveltejs/kit';
import { getCourses } from '$lib/server/db.js';

export async function load({ params }) {
	const allCourses = await getCourses();
	const courses = allCourses.filter(
		(c) => c.author_name.toLowerCase().replace(/\s+/g, '-') === params.username.toLowerCase()
	);
	if (courses.length === 0) error(404, 'Player not found');
	return { courses, author: courses[0].author_name, title: courses[0].author_title };
}
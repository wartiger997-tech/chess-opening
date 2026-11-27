import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { courses } from '../src/lib/data/curriculum.js';

test('curriculum has a substantial number of courses and lines', () => {
	assert.ok(courses.length >= 30);
	const lines = courses.reduce((n, c) => n + c.lines.length, 0);
	assert.ok(lines >= 200);
});

test('every seeded line is legal from the initial position', () => {
	for (const course of courses) {
		for (const line of course.lines) {
			const chess = new Chess();
			for (const move of line.moves) {
				assert.doesNotThrow(() => chess.move(move), `${course.slug} / ${line.name} / ${move}`);
			}
		}
	}
});

test('course slugs are unique', () => {
	const slugs = courses.map((c) => c.slug);
	assert.equal(new Set(slugs).size, slugs.length);
});

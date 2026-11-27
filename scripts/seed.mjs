import { ensureSeeded, getCourses } from '../src/lib/server/db.js';

await ensureSeeded();
const courses = await getCourses();
console.log(`Database ready: ${courses.length} courses, ${courses.reduce((n, c) => n + c.line_count, 0)} lines.`);

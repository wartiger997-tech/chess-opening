// @ts-nocheck
import { getDueLines } from '$lib/server/db.js';
export async function load({ locals }) {
	return { due: await getDueLines(locals.visitorId, 50), user: locals.user };
}
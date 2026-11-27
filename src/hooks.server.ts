// @ts-nocheck
import { randomUUID } from 'node:crypto';
import { ensureSeeded } from '$lib/server/db.js';
import { userForToken } from '$lib/server/auth.js';

const COOKIE = 'cr_session';
const VISITOR = 'cr_visitor_id';

export async function handle({ event, resolve }) {
	await ensureSeeded();
	const token = event.cookies.get(COOKIE);
	event.locals.user = await userForToken(token);

	let visitor = event.cookies.get(VISITOR);
	if (!visitor) {
		visitor = randomUUID();
		event.cookies.set(VISITOR, visitor, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 365
		});
	}
	event.locals.visitorId = event.locals.user ? `user:${event.locals.user.id}` : `guest:${visitor}`;

	const response = await resolve(event);
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return response;
}
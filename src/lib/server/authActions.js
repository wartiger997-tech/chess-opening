// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import { createSession, createUser, destroySession, findUser, verifyPassword } from './auth.js';

export const authActions = {
	signup: async ({ request, cookies, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') || '').trim();
		const password = String(form.get('password') || '');
		const displayName = String(form.get('displayName') || '').trim() || email.split('@')[0];
		if (!email.includes('@') || password.length < 8) {
			return fail(400, { error: 'Enter a valid email and a password of at least 8 characters.', email });
		}
		if (await findUser(email)) return fail(400, { error: 'An account with that email already exists.', email });
		const user = await createUser(email, password, displayName);
		const { token, expires } = await createSession(user.id);
		cookies.set('cr_session', token, { path: '/', httpOnly: true, sameSite: 'lax', expires: new Date(expires * 1000) });
		const next = url.searchParams.get('nextUrl') || '/dashboard';
		redirect(303, next.startsWith('/') ? next : '/dashboard');
	},

	signin: async ({ request, cookies, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') || '').trim();
		const password = String(form.get('password') || '');
		const user = await findUser(email);
		if (!user || !verifyPassword(password, user.password_hash)) {
			return fail(400, { error: 'Email or password is incorrect.', email });
		}
		const { token, expires } = await createSession(user.id);
		cookies.set('cr_session', token, { path: '/', httpOnly: true, sameSite: 'lax', expires: new Date(expires * 1000) });
		const next = url.searchParams.get('nextUrl') || '/dashboard';
		redirect(303, next.startsWith('/') ? next : '/dashboard');
	},

	signout: async ({ cookies }) => {
		await destroySession(cookies.get('cr_session'));
		cookies.delete('cr_session', { path: '/' });
		redirect(303, '/');
	}
};
// @ts-nocheck
import { fail } from '@sveltejs/kit';
export const actions = {
	send: async ({ request }) => {
		const form = await request.formData();
		const email = String(form.get('email') || '');
		const message = String(form.get('message') || '').trim();
		if (!email.includes('@') || message.length < 5) return fail(400, { error: 'Add a valid email and a short message.', email, message });
		return { ok: true };
	}
};
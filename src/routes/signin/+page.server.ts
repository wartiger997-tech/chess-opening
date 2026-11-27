// @ts-nocheck
import { authActions } from '$lib/server/authActions.js';
export const actions = authActions;
export async function load({ url }) {
	return { mode: 'signin', next: url.searchParams.get('nextUrl') || '/dashboard' };
}
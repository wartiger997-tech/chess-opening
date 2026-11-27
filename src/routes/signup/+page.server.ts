// @ts-nocheck
import { authActions } from '$lib/server/authActions.js';
export const actions = authActions;
export async function load({ url }) {
	const next = url.searchParams.get('nextUrl') || '/plans';
	return { next, mode: 'signup' };
}
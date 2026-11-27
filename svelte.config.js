import nodeAdapter from '@sveltejs/adapter-node';
import vercelAdapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const useVercel = process.env.VERCEL === '1' || process.env.DEPLOY_TARGET === 'vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: useVercel
			? vercelAdapter({ runtime: 'nodejs22.x', maxDuration: 60, memory: 1024 })
			: nodeAdapter(),
		alias: {
			$lib: 'src/lib'
		}
	}
};

export default config;
<script>
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { fly } from 'svelte/transition';
	import { page } from '$app/state';

	let { data, children } = $props();
</script>

<Navbar {data} />
<main class="min-h-[70vh]">
	{#key page.url.pathname}
		<div in:fly={{ y: 10, duration: 260 }}>
			{@render children()}
		</div>
	{/key}
</main>
<Footer />
<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	let { data, children } = $props();
</script>

<Navbar {data} />
<main class="min-h-[70vh]">{@render children()}</main>
<Footer />
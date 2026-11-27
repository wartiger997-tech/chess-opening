<script>
	import Icon from '$lib/components/Icon.svelte';
</script>

<div class="page-shell grid min-h-[60vh] place-items-center py-20">
	<div class="text-center">
		<p class="text-6xl font-black text-[#26262b]">404</p>
		<h1 class="mt-2 text-2xl font-black">This page moved or never existed.</h1>
		<p class="mt-2 text-sm text-[#a1a1aa]">The opening you are looking for might be in the library.</p>
		<a href="/openings" class="btn btn-primary mt-6 h-11 px-5 text-sm">Browse openings <Icon name="arrow-right" size={16} /></a>
	</div>
</div>
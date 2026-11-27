<script>
	import CourseCard from '$lib/components/CourseCard.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Tilt from '$lib/components/Tilt.svelte';
	let { data } = $props();
	let query = $state('');
	let side = $state('all');
	let title = $state('all');
	let sort = $state('popular');
	let courses = $derived.by(() => {
		let list = data.courses.filter((c) => {
			if (side !== 'all' && c.side !== side) return false;
			if (title !== 'all' && c.author_title !== title) return false;
			if (query && !(`${c.title} ${c.description} ${c.author_name}`.toLowerCase().includes(query.toLowerCase()))) return false;
			return true;
		});
		if (sort === 'lines') list = [...list].sort((a, b) => b.line_count - a.line_count);
		if (sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
		return list;
	});
</script>

<svelte:head>
	<title>Openings — ChessReps</title>
	<meta name="description" content="Browse every chess opening course. Filter by colour, title and length." />
</svelte:head>

<div class="page-shell py-12">
	<div class="max-w-2xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Course library</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Every opening, one place.</h1>
		<p class="mt-4 text-[#a1a1aa]">Search {data.courses.length} courses from titled players and community authors. The first line of every course is free.</p>
	</div>

	<div class="card mt-8 p-4">
		<div class="flex flex-col gap-3 lg:flex-row lg:items-center">
			<div class="relative flex-1">
				<Icon name="search" size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717a]" />
				<input class="input pl-10" placeholder="Search openings, ideas, authors…" bind:value={query} />
			</div>
			<div class="flex flex-wrap gap-2">
				<select class="input w-auto" bind:value={side}>
					<option value="all">Both colours</option>
					<option value="w">White</option>
					<option value="b">Black</option>
				</select>
				<select class="input w-auto" bind:value={title}>
					<option value="all">All titles</option>
					<option value="GM">GM</option>
					<option value="IM">IM</option>
					<option value="FM">FM</option>
					<option value="NM">NM</option>
				</select>
				<select class="input w-auto" bind:value={sort}>
					<option value="popular">Most popular</option>
					<option value="lines">Most lines</option>
					<option value="az">A–Z</option>
				</select>
			</div>
		</div>
	</div>

	<p class="mt-6 text-xs font-bold text-[#71717a]">{courses.length} courses</p>
	<div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each courses as course (course.id)}
			<Tilt class="h-full"><CourseCard {course} progress={data.progress?.[course.id]} /></Tilt>
		{/each}
	</div>
	{#if courses.length === 0}
		<div class="card mt-6 p-12 text-center">
			<p class="text-lg font-bold">No courses found</p>
			<p class="mt-2 text-sm text-[#a1a1aa]">Try a different search or clear the filters.</p>
			<button class="btn btn-secondary mt-5 h-10 px-4 text-sm" onclick={() => { query = ''; side = 'all'; title = 'all'; }}>Clear filters</button>
		</div>
	{/if}
</div>
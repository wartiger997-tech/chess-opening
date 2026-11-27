<script>
	import CourseCard from '$lib/components/CourseCard.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Tilt from '$lib/components/Tilt.svelte';
	let { data } = $props();
	let sort = $state('hot');
	let query = $state('');
	let items = $state(data.courses);
	$effect(() => { items = data.courses; });
	let list = $derived.by(() => {
		let l = items.filter((c) => !query || `${c.title} ${c.author_name}`.toLowerCase().includes(query.toLowerCase()));
		if (sort === 'top') l = [...l].sort((a, b) => b.upvotes - a.upvotes);
		if (sort === 'new') l = [...l].sort((a, b) => b.created_at - a.created_at);
		if (sort === 'hot') l = [...l].sort((a, b) => (b.upvotes + b.line_count) - (a.upvotes + a.line_count));
		return l;
	});
	async function upvote(id) {
		const res = await fetch('/api/upvote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ courseId: id }) });
		if (res.ok) {
			const data = await res.json();
			items = items.map((c) => c.id === id ? { ...c, upvotes: data.upvotes, voted: data.voted } : c);
		}
	}
</script>

<svelte:head>
	<title>Community courses — ChessReps</title>
	<meta name="description" content="Discover and upvote opening courses made by players." />
</svelte:head>

<div class="page-shell py-12">
	<div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
		<div class="max-w-2xl">
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Community</p>
			<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Courses made by players like you.</h1>
			<p class="mt-4 text-[#a1a1aa]">Open a course, play the lines, and upvote the ones that teach you something. Anyone can publish a repertoire.</p>
		</div>
		<a href="/course-creator/new" class="btn btn-primary h-11 shrink-0 px-5 text-sm"><Icon name="plus" size={16} /> Create a course</a>
	</div>

	<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
		<div class="relative flex-1">
			<Icon name="search" size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717a]" />
			<input class="input pl-10" placeholder="Search community courses" bind:value={query} />
		</div>
		<div class="flex gap-2">
			{#each [['hot', 'Hot'], ['top', 'Top'], ['new', 'New']] as [v, l]}
				<button class="chip cursor-pointer" class:bg-white={sort === v} class:text-black={sort === v} onclick={() => (sort = v)}>{l}</button>
			{/each}
		</div>
	</div>

	<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each list as course (course.id)}
			<div class="relative">
				<Tilt class="h-full"><CourseCard {course} /></Tilt>
				<button
					class="absolute right-5 top-[calc(100%-3.4rem)] z-10 flex items-center gap-1 rounded-full bg-[#101013]/90 px-2.5 py-1 text-[11px] font-bold ring-1 ring-[#2a2a31] backdrop-blur"
					class:text-[#60a5fa]={course.voted}
					onclick={() => upvote(course.id)}
					aria-label="Upvote"
				>
					<Icon name="heart" size={12} /> {course.upvotes}
				</button>
			</div>
		{/each}
	</div>
	{#if list.length === 0}
		<div class="card mt-6 p-12 text-center text-[#a1a1aa]">No community courses match that search.</div>
	{/if}
</div>
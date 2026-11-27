<script>
	import CourseCard from '$lib/components/CourseCard.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.author} — ChessReps</title>
</svelte:head>

<div class="page-shell py-12">
	<div class="flex items-center gap-4">
		<span class="grid h-16 w-16 place-items-center rounded-2xl bg-[#1b1b20] text-lg font-black ring-1 ring-[#33333d]">{data.title}</span>
		<div>
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Instructor</p>
			<h1 class="mt-1 text-3xl font-black tracking-tight">{data.author}</h1>
			<p class="mt-1 text-sm text-[#a1a1aa]">{data.courses.length} course{data.courses.length === 1 ? '' : 's'} · {data.courses.reduce((n, c) => n + c.line_count, 0)} lines</p>
		</div>
	</div>

	<div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each data.courses as course (course.id)}
			<CourseCard {course} />
		{/each}
	</div>
</div>
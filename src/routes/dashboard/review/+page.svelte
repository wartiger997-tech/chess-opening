<script>
	import Icon from '$lib/components/Icon.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Review queue — ChessReps</title>
	<meta name="description" content="Lines due for spaced-repetition review." />
</svelte:head>

<div class="page-shell py-10">
	<div class="max-w-2xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Spaced repetition</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight">Review queue</h1>
		<p class="mt-3 text-[#a1a1aa]">These lines are due. Play them again before the memory fades — that is where the long-term gains come from.</p>
	</div>

	<div class="mt-8 flex items-center justify-between">
		<p class="text-sm font-bold text-[#71717a]">{data.due.length} line{data.due.length === 1 ? '' : 's'} due</p>
		<a href="/dashboard" class="text-xs font-bold text-[#60a5fa]">Back to dashboard</a>
	</div>

	{#if data.due.length === 0}
		<div class="card mt-5 p-12 text-center">
			<span class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-400"><Icon name="check" size={26} /></span>
			<h2 class="mt-4 text-xl font-black">You are all caught up.</h2>
			<p class="mt-2 text-sm text-[#a1a1aa]">Finish a new line or come back later. Your next review will appear here automatically.</p>
			<a href="/openings" class="btn btn-primary mt-5 h-11 px-5 text-sm">Learn a new line</a>
		</div>
	{:else}
		<div class="mt-5 grid gap-3 md:grid-cols-2">
			{#each data.due as d}
				<a href={`/trainer/${d.course_id}/${d.line_id}`} class="card card-hover flex items-center gap-4 p-4">
					<span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#101013] text-sm font-black ring-1 ring-[#26262b]">{d.stage}</span>
					<div class="min-w-0 flex-1">
						<p class="truncate text-sm font-bold text-white">{d.line_name}</p>
						<p class="truncate text-xs text-[#71717a]">{d.course_title} · {d.reps} reps</p>
					</div>
					<span class="chip shrink-0">Review</span>
					<Icon name="arrow-right" size={16} class="shrink-0 text-[#52525b]" />
				</a>
			{/each}
		</div>
	{/if}
</div>
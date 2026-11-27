<script>
	import BoardPreview from '$lib/components/BoardPreview.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Tilt from '$lib/components/Tilt.svelte';
	let { data } = $props();
	const { course, lines, progress } = data;
	const pct = $derived(progress.total ? Math.round(((progress.mastered || 0) / progress.total) * 100) : 0);
	let tab = $state('lines');
</script>

<svelte:head>
	<title>{course.title} — ChessReps</title>
	<meta name="description" content={course.description} />
</svelte:head>

<div class="page-shell py-10">
	<nav class="mb-6 flex items-center gap-2 text-xs font-bold text-[#71717a]">
		<a href="/openings" class="hover:text-white">Openings</a>
		<Icon name="arrow-right" size={13} />
		<span class="text-[#d4d4d8]">{course.title}</span>
	</nav>

	<div class="grid gap-8 lg:grid-cols-[minmax(0,480px)_1fr]">
		<div>
			<Tilt class="card p-4">
				<BoardPreview fen={course.fen} orientation={course.side} />
				<div class="mt-4 flex items-center justify-between gap-3 px-1">
					<div class="flex items-center gap-2.5">
						<span class="grid h-9 w-9 place-items-center rounded-full bg-[#26262b] text-[11px] font-black ring-1 ring-[#3a3a44]">{course.author_title}</span>
						<div>
							<p class="text-sm font-black">{course.author_name}</p>
							<p class="text-[11px] text-[#71717a]">{course.author_title} · {course.country.toUpperCase()}</p>
						</div>
					</div>
					<span class="chip"><span class="h-1.5 w-1.5 rounded-full" class:bg-emerald-400={course.side === 'w'} class:bg-sky-400={course.side === 'b'}></span>{course.side === 'w' ? 'White' : 'Black'}</span>
				</div>
			</Tilt>

			<div class="card mt-5 p-5">
				<div class="flex items-center justify-between text-sm">
					<span class="font-bold text-[#d4d4d8]">Course progress</span>
					<span class="font-black text-white">{pct}%</span>
				</div>
				<div class="mt-3 h-2.5 overflow-hidden rounded-full bg-[#26262b]">
					<div class="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8]" style:width={`${pct}%`}></div>
				</div>
				<div class="mt-4 grid grid-cols-3 gap-2 text-center">
					<div class="rounded-xl bg-[#101013] p-3"><p class="text-lg font-black">{progress.total}</p><p class="text-[10px] font-bold text-[#71717a]">lines</p></div>
					<div class="rounded-xl bg-[#101013] p-3"><p class="text-lg font-black">{progress.started || 0}</p><p class="text-[10px] font-bold text-[#71717a]">started</p></div>
					<div class="rounded-xl bg-[#101013] p-3"><p class="text-lg font-black">{progress.mastered || 0}</p><p class="text-[10px] font-bold text-[#71717a]">mastered</p></div>
				</div>
			</div>
		</div>

		<div>
			<div class="flex flex-wrap items-center gap-2">
				<span class="chip bg-[#1d4ed8]/15 text-[#93c5fd] ring-1 ring-[#1d4ed8]/30">Free first line</span>
				<span class="chip">{course.line_count} lines</span>
				<span class="chip">Spaced repetition</span>
			</div>
			<h1 class="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{course.title}</h1>
			<p class="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#a1a1aa]">{course.description}</p>

			<div class="mt-7 flex flex-col gap-3 sm:flex-row">
				<a href={`/trainer/${course.id}/${lines[0].id}`} class="btn btn-primary h-12 px-6"><Icon name="play" size={17} /> Start the first line</a>
				{#if data.user}
					<a href="/dashboard/review" class="btn btn-secondary h-12 px-6"><Icon name="refresh" size={17} /> Review queue</a>
				{:else}
					<a href="/signup?nextUrl=/plans" class="btn btn-secondary h-12 px-6">Unlock all lines</a>
				{/if}
			</div>

			<div class="mt-8 flex gap-1 border-b border-[#1f1f25]">
				{#each [['lines', `Lines (${lines.length})`], ['about', 'About this course']] as [v, l]}
					<button
						class="px-4 py-3 text-sm font-bold transition-colors"
						class:border-b-2={tab === v}
						class:border-[#60a5fa]={tab === v}
						class:text-white={tab === v}
						class:text-[#71717a]={tab !== v}
						onclick={() => (tab = v)}>{l}</button>
				{/each}
			</div>

			{#if tab === 'lines'}
				<div class="mt-4 space-y-2.5">
					{#each lines as line, i}
						{@const p = data.lineProgress[line.id]}
						<a href={`/trainer/${course.id}/${line.id}`} class="card card-hover flex items-center gap-4 p-4">
							<span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#101013] text-xs font-black text-[#a1a1aa] ring-1 ring-[#26262b]">{i + 1}</span>
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-bold text-white">{line.name}</p>
								<p class="mt-0.5 truncate text-[11px] text-[#71717a]">{line.moves.slice(0, 12).join(' ')}{line.moves.length > 12 ? '…' : ''}</p>
							</div>
							{#if p?.stage >= 5}
								<span class="chip bg-emerald-500/10 text-emerald-400">Mastered</span>
							{:else if p?.reps > 0}
								<span class="chip">Review</span>
							{:else}
								<Icon name="arrow-right" size={16} class="text-[#52525b]" />
							{/if}
						</a>
					{/each}
				</div>
			{:else}
				<div class="card mt-4 p-6">
					<h2 class="text-lg font-black">How to use this course</h2>
					<ol class="mt-4 space-y-3 text-sm leading-relaxed text-[#a1a1aa]">
						<li><span class="font-bold text-white">1.</span> Start with the first line. Play the moves for {course.side === 'w' ? 'White' : 'Black'}.</li>
						<li><span class="font-bold text-white">2.</span> If you get a move wrong, the board shows the correct move. Try the line again.</li>
						<li><span class="font-bold text-white">3.</span> Finish the line to schedule a review. The trainer brings it back before you forget it.</li>
						<li><span class="font-bold text-white">4.</span> Move through the list in order. Each line adds a new idea to the same repertoire.</li>
					</ol>
					<div class="mt-6 rounded-xl border border-[#1d4ed8]/30 bg-[#1d4ed8]/10 p-4 text-sm text-[#bfdbfe]">
						<strong class="font-black text-white">Tip:</strong> say the plan out loud before you move. “I am preparing d4, then I castle and bring the rook to e1.”
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
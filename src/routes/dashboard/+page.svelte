<script>
	import Icon from '$lib/components/Icon.svelte';
	let { data } = $props();
	const firstName = $derived(data.user?.displayName?.split(' ')[0] || 'Player');
</script>

<svelte:head>
	<title>Dashboard — ChessReps</title>
	<meta name="description" content="Your progress, review queue and streak." />
</svelte:head>

<div class="page-shell py-10">
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div>
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Dashboard</p>
			<h1 class="mt-2 text-4xl font-black tracking-tight">Welcome back, {firstName}.</h1>
			<p class="mt-2 text-[#a1a1aa]">Here is what needs your attention today.</p>
		</div>
		<a href="/openings" class="btn btn-primary h-11 px-5 text-sm">Find a new course</a>
	</div>

	<div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
		{#each [
			['flame', data.streak, 'day streak', 'text-orange-400'],
			['target', data.stats.mastered || 0, 'lines mastered', 'text-emerald-400'],
			['refresh', data.stats.due || 0, 'due for review', 'text-sky-400'],
			['book', data.stats.reps || 0, 'total reps', 'text-violet-400']
		] as [icon, n, label, color]}
			<div class="card p-5">
				<div class="flex items-center justify-between">
					<span class="grid h-9 w-9 place-items-center rounded-lg bg-[#101013] ring-1 ring-[#26262b] {color}"><Icon name={icon} size={18} /></span>
					<span class="text-[10px] font-bold uppercase tracking-wider text-[#52525b]">all time</span>
				</div>
				<p class="mt-4 text-3xl font-black">{n}</p>
				<p class="text-xs font-bold text-[#71717a]">{label}</p>
			</div>
		{/each}
	</div>

	<div class="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
		<div class="card p-5">
			<div class="flex items-center justify-between">
				<h2 class="text-lg font-black">Continue learning</h2>
				<a href="/openings" class="text-xs font-bold text-[#60a5fa]">Browse all</a>
			</div>
			{#if data.recent.length === 0}
				<div class="mt-6 rounded-xl border border-dashed border-[#2a2a31] p-8 text-center">
					<p class="text-sm font-bold text-[#d4d4d8]">No lines started yet</p>
					<p class="mt-1 text-xs text-[#71717a]">Play the free first line of any course to begin.</p>
					<a href="/openings" class="btn btn-primary mt-4 h-10 px-4 text-xs">Start a line</a>
				</div>
			{:else}
				<div class="mt-4 space-y-2.5">
					{#each data.recent as r}
						<a href={`/trainer/${r.course_id}/${r.line_id}`} class="flex items-center gap-3 rounded-xl bg-[#101013] p-3 ring-1 ring-[#1f1f25] hover:ring-[#3a3a44]">
							<span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#1b1b20] text-xs font-black ring-1 ring-[#2a2a31]">{r.side === 'w' ? 'W' : 'B'}</span>
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-bold">{r.line_name}</p>
								<p class="truncate text-[11px] text-[#71717a]">{r.course_title}</p>
							</div>
							<span class="chip shrink-0">Stage {r.stage}</span>
							<Icon name="arrow-right" size={15} class="shrink-0 text-[#52525b]" />
						</a>
					{/each}
				</div>
			{/if}
		</div>

		<div class="space-y-6">
			<div class="card p-5">
				<div class="flex items-center justify-between">
					<h2 class="text-lg font-black">Review queue</h2>
					<span class="chip">{data.stats.due || 0} due</span>
				</div>
				{#if data.due.length === 0}
					<p class="mt-4 text-sm text-[#71717a]">Nothing due. Finish a new line to schedule your next review.</p>
				{:else}
					<div class="mt-4 space-y-2">
						{#each data.due as d}
							<a href={`/trainer/${d.course_id}/${d.line_id}`} class="flex items-center justify-between gap-3 rounded-lg bg-[#101013] p-2.5 hover:bg-[#1b1b20]">
								<span class="truncate text-xs font-bold">{d.line_name}</span>
								<span class="shrink-0 text-[10px] text-[#71717a]">{d.course_title}</span>
							</a>
						{/each}
					</div>
				{/if}
				<a href="/dashboard/review" class="btn btn-secondary mt-4 h-10 w-full text-xs">Open review queue</a>
			</div>

			<div class="card p-5">
				<h2 class="text-lg font-black">Membership</h2>
				<div class="mt-3 rounded-xl border border-[#1d4ed8]/30 bg-[#1d4ed8]/10 p-4">
					<p class="text-sm font-black text-white">{data.user ? (data.user.plan === 'lifetime' ? 'Lifetime member' : 'Trial member') : 'Guest player'}</p>
					<p class="mt-1 text-xs text-[#bfdbfe]">{data.user ? (data.user.plan === 'lifetime' ? 'Full lifetime access to every course and feature.' : 'Full access for 7 days. No payment today.') : 'Create an account to sync progress across devices.'}</p>
				</div>
				<a href={data.user ? '/plans' : '/signup'} class="btn btn-primary mt-4 h-10 w-full text-xs">{data.user ? 'View plans' : 'Start free trial'}</a>
			</div>
		</div>
	</div>
</div>
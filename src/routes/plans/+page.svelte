<script>
	import Icon from '$lib/components/Icon.svelte';
	const faqs = [
		['How does the free trial work?', 'You get full access for 7 days. We remind you before it ends. Cancel in one click, no questions asked.'],
		['What is included?', 'Every course, every line, all game modes, the review queue, community courses and the course creator.'],
		['Can I cancel anytime?', 'Yes. One click in your account settings. No phone call, no retention maze.'],
		['Do I need to know the moves already?', 'No. The trainer shows the board, accepts only the right move, and explains the idea after each line.']
	];
</script>

<svelte:head>
	<title>Plans — ChessReps</title>
	<meta name="description" content="Start free for 7 days, then $34.99 a year. Unlimited openings and spaced repetition." />
</svelte:head>

<div class="page-shell py-14">
	<div class="mx-auto max-w-2xl text-center">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Plans</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">One membership. Every opening.</h1>
		<p class="mt-4 text-[#a1a1aa]">Start free for 7 days. Then $34.99 a year — about $2.92 a month. Cancel anytime.</p>
	</div>

	<div class="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
		<div class="card p-7">
			<p class="text-sm font-black text-[#a1a1aa]">Free</p>
			<p class="mt-3 text-4xl font-black">$0</p>
			<p class="mt-1 text-xs text-[#71717a]">forever</p>
			<ul class="mt-6 space-y-3 text-sm text-[#a1a1aa]">
				{#each ['First line of every course', 'Playable board and move validation', 'Community course browsing'] as t}
					<li class="flex gap-2.5"><Icon name="check" size={16} class="mt-0.5 shrink-0 text-[#71717a]" />{t}</li>
				{/each}
			</ul>
			<a href="/openings" class="btn btn-secondary mt-7 h-11 w-full text-sm">Browse free lines</a>
		</div>

		<div class="card relative overflow-hidden border-[#1d4ed8]/50 p-7">
			<div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8]"></div>
			<div class="flex items-center justify-between">
				<p class="text-sm font-black text-white">Unlimited</p>
				<span class="chip bg-[#1d4ed8]/15 text-[#93c5fd]">7 days free</span>
			</div>
			<p class="mt-3 text-4xl font-black">$34.99<span class="text-base font-bold text-[#71717a]"> / year</span></p>
			<p class="mt-1 text-xs text-[#71717a]">then $2.92/month, billed yearly</p>
			<ul class="mt-6 space-y-3 text-sm text-[#d4d4d8]">
				{#each ['Unlimited access to 1000+ openings', 'Spaced repetition and review queue', 'All game modes and progress sync', 'Community courses and course creator', 'New courses added every week'] as t}
					<li class="flex gap-2.5"><Icon name="check" size={16} class="mt-0.5 shrink-0 text-emerald-400" />{t}</li>
				{/each}
			</ul>
			<a href="/signup?nextUrl=/plans" class="btn btn-primary mt-7 h-12 w-full text-sm">Start for free</a>
			<p class="mt-3 text-center text-[11px] text-[#52525b]">No payment today. We remind you before the trial ends.</p>
		</div>
	</div>

	<div class="mx-auto mt-12 max-w-3xl">
		<h2 class="text-center text-2xl font-black">Common questions</h2>
		<div class="mt-6 space-y-3">
			{#each faqs as [q, a]}
				<details class="card group p-5">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-white">{q}<Icon name="chevron-down" size={17} class="shrink-0 text-[#71717a] transition-transform group-open:rotate-180" /></summary>
					<p class="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{a}</p>
				</details>
			{/each}
		</div>
	</div>

	<div class="mx-auto mt-12 max-w-3xl rounded-[24px] border border-[#1d4ed8]/30 bg-[#1d4ed8]/10 p-7 text-center">
		<p class="text-lg font-black">“I went from 1–3 in tournaments to 6 wins and no losses.”</p>
		<p class="mt-2 text-xs font-bold text-[#71717a]">Ralph · verified player</p>
	</div>
</div>
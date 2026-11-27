<script>
	import CourseCard from '$lib/components/CourseCard.svelte';
	import BoardPreview from '$lib/components/BoardPreview.svelte';
	import Icon from '$lib/components/Icon.svelte';
	let { data } = $props();
	let filter = $state('all');
	let query = $state('');
	let courses = $derived(
		data.courses.filter((c) => {
			if (filter === 'white' && c.side !== 'w') return false;
			if (filter === 'black' && c.side !== 'b') return false;
			if (query && !(`${c.title} ${c.author_name}`.toLowerCase().includes(query.toLowerCase()))) return false;
			return true;
		})
	);
	const faqs = [
		['How does the free trial work?', 'You get full access for 7 days. We remind you before it ends, and you can cancel in one click.'],
		['What openings are included?', 'Every major opening system, for both colours: Italian, Ruy Lopez, Sicilian, Caro-Kann, Queen’s Gambit, King’s Indian and many more.'],
		['Will it actually improve my game?', 'You learn by playing the moves, not by reading. Spaced repetition brings each line back just before you forget it.'],
		['Can I create my own course?', 'Yes. Paste your PGN lines into the course creator, validate them on the board, and publish to the community.']
	];
</script>

<svelte:head>
	<title>ChessReps — Learn chess openings by playing the moves</title>
	<meta name="description" content="Learn chess openings by playing every move. Titled courses, spaced repetition and a free first line in every course." />
</svelte:head>

<section class="relative overflow-hidden">
	<div class="hero-glow"></div>
	<div class="page-shell relative grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-20">
		<div class="fade-in">
			<div class="chip mb-5 bg-[#161619]">
				<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
				1.5M+ players improving their game
			</div>
			<h1 class="text-[42px] font-black leading-[1.03] tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
				Chess openings,<br />
				<span class="gradient-text">learned by playing.</span>
			</h1>
			<p class="mt-6 max-w-xl text-[17px] leading-relaxed text-[#a1a1aa]">
				Play the moves yourself, drill every line with spaced repetition, and build a repertoire that actually
				shows up in your games. Courses from titled players. The first line of every course is free.
			</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<a href="/signup?nextUrl=/plans" class="btn btn-primary h-13 px-7 text-[15px]">Start for free <Icon name="arrow-right" size={18} /></a>
				<a href="/openings" class="btn btn-secondary h-13 px-7 text-[15px]">Browse openings</a>
			</div>
			<div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-[#71717a]">
				<span class="flex items-center gap-1.5"><Icon name="check" size={14} class="text-emerald-400" /> No card required</span>
				<span class="flex items-center gap-1.5"><Icon name="check" size={14} class="text-emerald-400" /> Cancel anytime</span>
				<span class="flex items-center gap-1.5"><Icon name="check" size={14} class="text-emerald-400" /> 1000+ openings</span>
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-[520px]">
			<div class="absolute -inset-6 rounded-[32px] bg-gradient-to-b from-[#1d4ed8]/20 to-transparent blur-2xl"></div>
			<div class="card relative rotate-[-1.5deg] p-4 shadow-2xl">
				<div class="mb-3 flex items-center justify-between px-1">
					<div class="flex items-center gap-2">
						<span class="grid h-8 w-8 place-items-center rounded-full bg-[#26262b] text-[10px] font-black ring-1 ring-[#3a3a44]">GM</span>
						<div>
							<p class="text-sm font-black leading-none">The Italian Game</p>
							<p class="mt-1 text-[11px] text-[#71717a]">GM Elena Marchetti · {data.courses[0]?.lineCount ?? data.courses[0]?.line_count ?? 12} lines</p>
						</div>
					</div>
					<span class="chip">White</span>
				</div>
				<BoardPreview fen={data.courses[0]?.fen} orientation="w" />
				<div class="mt-3 flex items-center justify-between rounded-xl bg-[#101013] px-3 py-2.5">
					<div class="flex items-center gap-2 text-xs font-bold text-[#d4d4d8]">
						<span class="grid h-6 w-6 place-items-center rounded-md bg-[#1d4ed8] text-[10px]">1</span>
						e4 e5 2. Nf3 Nc6 3. Bc4
					</div>
					<span class="text-[11px] font-bold text-emerald-400">Correct!</span>
				</div>
			</div>
			<div class="card absolute -bottom-8 -left-4 hidden w-44 rotate-[2deg] p-3 shadow-xl sm:block">
				<div class="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[#a1a1aa]"><Icon name="flame" size={13} class="text-orange-400" /> 12 day streak</div>
				<div class="h-2 overflow-hidden rounded-full bg-[#26262b]"><div class="h-full w-3/4 rounded-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8]"></div></div>
				<p class="mt-2 text-[10px] text-[#71717a]">Review queue · 8 due</p>
			</div>
		</div>
	</div>
</section>

<section class="border-y border-[#1f1f25] bg-[#0b0b0e]">
	<div class="page-shell grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
		{#each [['1.5M+', 'players'], ['1000+', 'openings'], ['4.9', 'average rating'], ['12', 'day average streak']] as [n, l]}
			<div class="text-center">
				<p class="text-2xl font-black text-white sm:text-3xl">{n}</p>
				<p class="mt-1 text-xs font-bold text-[#71717a]">{l}</p>
			</div>
		{/each}
	</div>
</section>

<section class="page-shell py-20">
	<div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
		<div>
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Titled courses</p>
			<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Learn from players who play it.</h2>
			<p class="mt-3 max-w-xl text-[#a1a1aa]">Every course is a complete repertoire, not a wall of variations. Pick a side and start playing.</p>
		</div>
		<div class="flex flex-wrap gap-2">
			{#each [['all', 'All'], ['white', 'White'], ['black', 'Black']] as [v, l]}
				<button
					class="chip cursor-pointer"
					class:bg-white={filter === v}
					class:text-black={filter === v}
					onclick={() => (filter = v)}>{l}</button>
			{/each}
		</div>
	</div>

	<div class="mt-8 flex items-center gap-3">
		<div class="relative flex-1">
			<Icon name="search" size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717a]" />
			<input class="input pl-10" placeholder="Search openings or authors" bind:value={query} />
		</div>
		<a href="/openings" class="btn btn-secondary hidden h-11 px-4 text-sm sm:inline-flex">View all</a>
	</div>

	<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each courses.slice(0, 9) as course (course.id)}
			<CourseCard {course} progress={data.progress?.[course.id]} />
		{/each}
	</div>
	{#if courses.length === 0}
		<div class="card mt-6 p-10 text-center text-[#a1a1aa]">No openings match that search.</div>
	{/if}
</section>

<section class="border-y border-[#1f1f25] bg-[#0b0b0e]">
	<div class="page-shell py-20">
		<div class="mx-auto max-w-2xl text-center">
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Why it works</p>
			<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Reading about openings is not training.</h2>
			<p class="mt-4 text-[#a1a1aa]">Your brain remembers what you do. ChessReps makes you play every move of every line until it is automatic.</p>
		</div>
		<div class="mt-12 grid gap-5 md:grid-cols-3">
			{#each [
				['play', 'Learn by playing', 'The board resets and you play the side to move. Wrong move? See the right one and try again.'],
				['refresh', 'Spaced repetition', 'Each line comes back just before you forget it. Short sessions, long-term memory.'],
				['target', 'A real repertoire', 'Complete lines for White and Black, with plans and ideas attached to the positions.']
			] as [icon, title, text]}
				<div class="card p-6">
					<span class="grid h-11 w-11 place-items-center rounded-xl bg-[#1d4ed8]/15 text-[#60a5fa] ring-1 ring-[#1d4ed8]/30"><Icon name={icon} size={21} /></span>
					<h3 class="mt-5 text-lg font-black">{title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-[#a1a1aa]">{text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="page-shell py-20">
	<div class="mx-auto max-w-2xl text-center">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">How it works</p>
		<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Three steps. Then it is muscle memory.</h2>
	</div>
	<div class="mt-12 grid gap-6 md:grid-cols-3">
		{#each [
			['01', 'Pick a course', 'Choose a repertoire for your colour and level. Every course starts with a free line.'],
			['02', 'Play the line', 'Make the moves on the board. Hints and the correct move are always one click away.'],
			['03', 'Review and repeat', 'The trainer schedules each line for review. Keep your streak and watch your mastery grow.']
		] as [n, t, d]}
			<div class="relative">
				<span class="text-5xl font-black text-[#1f1f25]">{n}</span>
				<h3 class="mt-2 text-lg font-black">{t}</h3>
				<p class="mt-2 text-sm leading-relaxed text-[#a1a1aa]">{d}</p>
			</div>
		{/each}
	</div>
</section>

<section class="border-y border-[#1f1f25] bg-[#0b0b0e]">
	<div class="page-shell py-20">
		<div class="mx-auto max-w-2xl text-center">
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Players love it</p>
			<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">“I actually remember the lines now.”</h2>
		</div>
		<div class="mt-12 grid gap-5 md:grid-cols-3">
			{#each [
				['Daniel', 'I learned 27 lines of the Scotch in one evening and played the exact line in my next game.'],
				['Rahul', 'I tried books, Lichess studies and Chess.com openings. Nothing made the theory stick like this.'],
				['Ralph', 'I went from 1-3 in tournaments to 6 wins, no losses. The tutorials work.']
			] as [name, text]}
				<div class="card p-6">
					<div class="flex gap-0.5 text-amber-400">{#each Array(5) as _}<Icon name="star" size={14} />{/each}</div>
					<p class="mt-4 text-sm leading-relaxed text-[#d4d4d8]">“{text}”</p>
					<div class="mt-5 flex items-center gap-2.5">
						<span class="grid h-8 w-8 place-items-center rounded-full bg-[#26262b] text-xs font-black ring-1 ring-[#3a3a44]">{name[0]}</span>
						<span class="text-xs font-bold text-[#a1a1aa]">{name}</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="page-shell py-20">
	<div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
		<div>
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Common questions</p>
			<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Everything else you might ask.</h2>
			<p class="mt-4 text-[#a1a1aa]">Still curious? <a href="/contact" class="text-white underline decoration-[#3f3f4a] underline-offset-4">Talk to us</a>.</p>
		</div>
		<div class="space-y-3">
			{#each faqs as [q, a]}
				<details class="card group p-5">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-white">
						{q}<Icon name="chevron-down" size={18} class="shrink-0 text-[#71717a] transition-transform group-open:rotate-180" />
					</summary>
					<p class="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<section class="page-shell pb-24">
	<div class="relative overflow-hidden rounded-[28px] border border-[#1d4ed8]/40 bg-gradient-to-br from-[#1d4ed8]/25 via-[#161619] to-[#161619] p-8 sm:p-14">
		<div class="relative">
			<h2 class="max-w-xl text-3xl font-black tracking-tight sm:text-4xl">Your next game starts with the first move.</h2>
			<p class="mt-3 max-w-lg text-[#a1a1aa]">Try any first line free. No account, no card, no catch.</p>
			<div class="mt-7 flex flex-col gap-3 sm:flex-row">
				<a href="/openings" class="btn btn-primary h-12 px-6">Start a free line</a>
				<a href="/plans" class="btn btn-secondary h-12 px-6">See plans</a>
			</div>
		</div>
	</div>
</section>
<script>
	import Icon from '$lib/components/Icon.svelte';
	const values = [
		['play', 'Learn by doing', 'Reading a line is not the same as playing it. Every course is a board, not a PDF.'],
		['refresh', 'Remember for the long term', 'Spaced repetition brings each line back just before it fades.'],
		['users', 'Titled authors, real plans', 'Courses are built around ideas you can reproduce in a real game.']
	];
</script>

<svelte:head>
	<title>About — ChessReps</title>
	<meta name="description" content="Why we built a chess opening trainer based on playing the moves." />
</svelte:head>

<div class="page-shell py-14">
	<div class="max-w-3xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">About</p>
		<h1 class="mt-2 text-4xl font-black leading-tight tracking-tight sm:text-5xl">We built the trainer we wanted to use.</h1>
		<p class="mt-5 text-[17px] leading-relaxed text-[#a1a1aa]">
			Most opening material is written to be read. You highlight a line, nod along, and forget it before the next game.
			ChessReps is an independent demo of a different approach: you learn an opening by playing every move of it,
			then the app brings the line back until it is automatic.
		</p>
	</div>

	<div class="mt-12 grid gap-5 md:grid-cols-3">
		{#each values as [icon, title, text]}
			<div class="card p-6">
				<span class="grid h-11 w-11 place-items-center rounded-xl bg-[#1d4ed8]/15 text-[#60a5fa] ring-1 ring-[#1d4ed8]/30"><Icon name={icon} size={21} /></span>
				<h2 class="mt-5 text-lg font-black">{title}</h2>
				<p class="mt-2 text-sm leading-relaxed text-[#a1a1aa]">{text}</p>
			</div>
		{/each}
	</div>

	<div class="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
		<div>
			<h2 class="text-2xl font-black">How a line becomes memory</h2>
			<p class="mt-3 text-sm leading-relaxed text-[#a1a1aa]">A short loop, repeated until the moves are automatic.</p>
		</div>
		<div class="space-y-4">
			{#each [
				['01', 'See the position', 'The board starts from the opening position. You are told which side you are playing.'],
				['02', 'Play the move', 'Only the correct move is accepted. A wrong move gives immediate feedback and the right idea.'],
				['03', 'Sleep on it', 'The line is scheduled for review with a simple spaced-repetition algorithm.'],
				['04', 'Play it in a game', 'The goal is not to recite theory. It is to recognise the position and know the plan.']
			] as [n, t, d]}
				<div class="card flex gap-4 p-5">
					<span class="text-2xl font-black text-[#2a2a31]">{n}</span>
					<div><h3 class="font-black">{t}</h3><p class="mt-1 text-sm text-[#a1a1aa]">{d}</p></div>
				</div>
			{/each}
		</div>
	</div>

	<div class="mt-14 rounded-[24px] border border-[#2a2a31] bg-[#0b0b0e] p-7">
		<h2 class="text-lg font-black">A note on this project</h2>
		<p class="mt-2 max-w-3xl text-sm leading-relaxed text-[#a1a1aa]">
			This is an independent, educational clone built to demonstrate the product design and learning loop.
			It does not copy the upstream site’s proprietary course text, user data or private APIs. All lesson prose
			and fictional instructor profiles in this demo are original. Chess moves and opening theory are facts.
		</p>
	</div>
</div>
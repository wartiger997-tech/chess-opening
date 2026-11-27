<script>
	import Icon from '$lib/components/Icon.svelte';
	const notes = [
		['I learned 27 lines of the Scotch in one evening and played the exact line in my next game.', 'Daniel', 'Feb 2026'],
		['I tried books, Lichess studies and Chess.com openings. Nothing made the theory stick like this.', 'Rahul', 'Mar 2025'],
		['I went from 1–3 in tournaments to 6 wins, no losses, and winning positions in the two draws.', 'Ralph', 'Apr 2025'],
		['The review queue is the feature. I open the app, play eight lines, and I am done.', 'Marta', 'May 2025'],
		['I finally understand the Italian Game plans instead of memorising the first ten moves.', 'Tom', 'Jun 2025'],
		['The wrong-move feedback is gentle but honest. It makes me look again instead of guessing.', 'Aiko', 'Jul 2025']
	];
</script>

<svelte:head>
	<title>Love notes — ChessReps</title>
	<meta name="description" content="Messages from players using ChessReps." />
</svelte:head>

<div class="page-shell py-14">
	<div class="mx-auto max-w-2xl text-center">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Love notes</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Notes from players.</h1>
		<p class="mt-4 text-[#a1a1aa]">A few of the messages that keep the project going. Names and quotes are illustrative for this demo.</p>
	</div>
	<div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
		{#each notes as [text, name, date]}
			<div class="card p-6">
				<div class="flex gap-0.5 text-amber-400">{#each Array(5) as _}<Icon name="star" size={14} />{/each}</div>
				<p class="mt-4 text-sm leading-relaxed text-[#d4d4d8]">“{text}”</p>
				<div class="mt-5 flex items-center justify-between">
					<span class="grid h-8 w-8 place-items-center rounded-full bg-[#26262b] text-xs font-black ring-1 ring-[#3a3a44]">{name[0]}</span>
					<span class="text-xs font-bold text-[#a1a1aa]">{name}</span>
					<span class="text-[10px] text-[#52525b]">{date}</span>
				</div>
			</div>
		{/each}
	</div>
</div>
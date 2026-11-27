<script>
	import { Chess } from 'chess.js';
	import BoardPreview from '$lib/components/BoardPreview.svelte';
	import Icon from '$lib/components/Icon.svelte';

	let pgn = $state('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O');
	let chess = $state(new Chess());
	let ply = $state(0);
	let moves = $state([]);
	let error = $state('');

	function load() {
		error = '';
		try {
			const c = new Chess();
			c.loadPgn(pgn);
			moves = c.history({ verbose: true });
			chess = new Chess();
			ply = 0;
		} catch {
			error = 'That PGN could not be parsed. Check the moves.';
			moves = [];
		}
	}

	function step(to) {
		const c = new Chess();
		for (let i = 0; i < to && i < moves.length; i++) c.move(moves[i].san);
		chess = c;
		ply = to;
	}

	let fen = $derived(chess.fen());
	let evalText = $derived.by(() => {
		const values = { p: 1, n: 3, b: 3.15, r: 5, q: 9, k: 0 };
		let score = 0;
		for (const row of chess.board()) for (const p of row) if (p) score += (p.color === 'w' ? 1 : -1) * values[p.type];
		return `${score > 0 ? '+' : ''}${score.toFixed(2)}`;
	});
	let lastMove = $derived(ply > 0 ? { from: moves[ply - 1].from, to: moves[ply - 1].to } : null);
	load();
</script>

<svelte:head>
	<title>Analysis — ChessReps</title>
	<meta name="description" content="Paste a PGN and walk through the game on a local board." />
</svelte:head>

<div class="page-shell py-12">
	<div class="max-w-2xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Analysis</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Paste a game. Walk through it.</h1>
		<p class="mt-4 text-[#a1a1aa]">A lightweight local board: parse PGN, step through the moves, and see a simple material count. No engine, no account.</p>
	</div>

	<div class="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
		<div class="card p-5">
			<label class="mb-2 block text-xs font-bold text-[#a1a1aa]" for="pgn">PGN</label>
			<textarea id="pgn" class="input min-h-40 font-mono text-xs" bind:value={pgn}></textarea>
			{#if error}<p class="mt-2 text-xs text-red-400">{error}</p>{/if}
			<button class="btn btn-primary mt-3 h-10 px-4 text-xs" onclick={load}>Load game</button>

			<div class="mt-5 flex items-center justify-between rounded-xl bg-[#101013] p-3">
				<div class="text-xs font-bold text-[#71717a]">Material</div>
				<div class="text-lg font-black" class:text-emerald-400={evalText.startsWith('+')} class:text-red-400={evalText.startsWith('-')}>{evalText}</div>
			</div>

			<div class="mt-4 max-h-56 space-y-1 overflow-auto pr-1 no-scrollbar">
				{#each moves as m, i}
					<button class="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-[#1b1b20]" class:highlight={i === ply - 1} onclick={() => step(i + 1)}>
						<span class="w-5 text-right font-bold text-[#52525b]">{i % 2 === 0 ? Math.floor(i / 2) + 1 + '.' : ''}</span>
						<span class="font-bold" class:text-white={i === ply - 1}>{m.san}</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="card p-4">
			<BoardPreview {fen} orientation="w" />
			<div class="mt-4 flex items-center justify-between gap-2">
				<button class="btn btn-secondary h-10 px-3 text-xs" onclick={() => step(Math.max(0, ply - 1))} disabled={ply === 0}>Prev</button>
				<span class="text-xs font-bold text-[#71717a]">{ply} / {moves.length}</span>
				<button class="btn btn-secondary h-10 px-3 text-xs" onclick={() => step(Math.min(moves.length, ply + 1))} disabled={ply >= moves.length}>Next</button>
			</div>
			{#if lastMove}
				<p class="mt-3 text-center text-xs text-[#71717a]">Last move: <span class="font-bold text-white">{moves[ply - 1].san}</span></p>
			{/if}
		</div>
	</div>
</div>
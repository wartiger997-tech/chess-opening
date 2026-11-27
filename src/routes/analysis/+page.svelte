<script>
	import { Chess } from 'chess.js';
	import Chessboard from '$lib/components/Chessboard.svelte';
	import Icon from '$lib/components/Icon.svelte';

	const sample = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O';

	let pgn = $state(sample);
	let game = $state(new Chess());
	let loadedMoves = $state([]);
	let ply = $state(0);
	let orientation = $state('w');
	let error = $state('');
	let copied = $state(false);

	let fen = $derived(game.fen());
	let history = $derived(game.history({ verbose: true }));
	let displayMoves = $derived(loadedMoves.length ? loadedMoves : history);
	let lastMove = $derived(history.length ? { from: history[history.length - 1].from, to: history[history.length - 1].to } : null);

	let evalText = $derived.by(() => {
		const values = { p: 1, n: 3, b: 3.15, r: 5, q: 9, k: 0 };
		let score = 0;
		for (const row of game.board()) {
			for (const piece of row) {
				if (piece) score += (piece.color === 'w' ? 1 : -1) * values[piece.type];
			}
		}
		return `${score > 0 ? '+' : ''}${score.toFixed(2)}`;
	});

	let status = $derived.by(() => {
		if (game.isCheckmate()) return 'Checkmate';
		if (game.isDraw()) return 'Draw';
		if (game.isCheck()) return `${game.turn() === 'w' ? 'White' : 'Black'} is in check`;
		return `${game.turn() === 'w' ? 'White' : 'Black'} to move`;
	});

	function play(from, to, promotion) {
		const next = new Chess(game.fen());
		try {
			next.move({ from, to, promotion });
			game = next;
			loadedMoves = [];
			ply = 0;
			error = '';
		} catch {
			error = 'That move is not legal.';
		}
	}

	function undo() {
		const moves = game.history({ verbose: true });
		if (!moves.length) return;
		const next = new Chess();
		for (const move of moves.slice(0, -1)) next.move(move.san);
		game = next;
		loadedMoves = [];
	}

	function reset() {
		game = new Chess();
		loadedMoves = [];
		ply = 0;
		error = '';
	}

	function load() {
		error = '';
		try {
			const next = new Chess();
			next.loadPgn(pgn);
			loadedMoves = next.history({ verbose: true });
			game = new Chess();
			ply = 0;
		} catch {
			error = 'That PGN could not be parsed. Check the moves.';
			loadedMoves = [];
		}
	}

	function step(to) {
		if (!loadedMoves.length) return;
		const next = new Chess();
		for (let i = 0; i < to && i < loadedMoves.length; i++) next.move(loadedMoves[i].san);
		game = next;
		ply = to;
	}

	async function copyFen() {
		try {
			await navigator.clipboard.writeText(fen);
			copied = true;
			setTimeout(() => (copied = false), 1200);
		} catch {
			error = 'Could not copy the FEN.';
		}
	}

	load();
</script>

<svelte:head>
	<title>Analysis — ChessReps</title>
	<meta name="description" content="Play a full chess game, paste a PGN, step through moves and copy the FEN." />
</svelte:head>

<div class="page-shell py-12">
	<div class="max-w-2xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Analysis</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Play it out on the board.</h1>
		<p class="mt-4 text-[#a1a1aa]">
			A complete local game: click or drag pieces, undo, reset, flip the board, paste a PGN and step through it.
			No engine, no account.
		</p>
	</div>

	<div class="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
		<div class="card p-4">
			<div class="mb-3 flex items-center justify-between gap-2 px-1">
				<div>
					<p class="text-sm font-black text-white">{status}</p>
					<p class="text-[11px] text-[#71717a]">Move {Math.floor(history.length / 2) + 1} · material {evalText}</p>
				</div>
				<div class="flex items-center gap-1.5">
					<button class="btn btn-secondary h-8 px-2.5 text-[11px]" onclick={undo} disabled={!history.length}><Icon name="arrow-right" size={13} class="rotate-180" /> Undo</button>
					<button class="btn btn-secondary h-8 px-2.5 text-[11px]" onclick={reset}><Icon name="refresh" size={13} /> Reset</button>
					<button class="btn btn-secondary h-8 px-2.5 text-[11px]" onclick={() => (orientation = orientation === 'w' ? 'b' : 'w')}>Flip</button>
				</div>
			</div>

			<Chessboard {fen} {orientation} interactive onMove={play} {lastMove} />

			<div class="mt-3 flex items-center justify-between gap-2 px-1">
				<span class="text-[11px] font-bold text-[#71717a]">Click a piece, then a destination — or drag it.</span>
				<button class="btn btn-secondary h-8 px-2.5 text-[11px]" onclick={copyFen}>
					{#if copied}<Icon name="check" size={13} /> Copied{:else}<Icon name="grid" size={13} /> Copy FEN{/if}
				</button>
			</div>
			{#if error}<p class="mt-2 px-1 text-xs text-red-400">{error}</p>{/if}
		</div>

		<div class="space-y-4">
			<div class="card p-5">
				<label class="mb-2 block text-xs font-bold text-[#a1a1aa]" for="pgn">PGN</label>
				<textarea id="pgn" class="input min-h-32 font-mono text-xs" bind:value={pgn}></textarea>
				<button class="btn btn-primary mt-3 h-10 px-4 text-xs" onclick={load}>Load game</button>

				<div class="mt-4 flex items-center justify-between rounded-xl bg-[#101013] p-3">
					<div class="text-xs font-bold text-[#71717a]">Material</div>
					<div class="text-lg font-black" class:text-emerald-400={evalText.startsWith('+')} class:text-red-400={evalText.startsWith('-')}>{evalText}</div>
				</div>

				<div class="mt-4 max-h-56 space-y-1 overflow-auto pr-1 no-scrollbar">
					{#each displayMoves as m, i}
						<button
							class="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-[#1b1b20]"
							class:highlight={i === (loadedMoves.length ? ply - 1 : history.length - 1)}
							onclick={() => (loadedMoves.length ? step(i + 1) : null)}
						>
							<span class="w-5 text-right font-bold text-[#52525b]">{i % 2 === 0 ? Math.floor(i / 2) + 1 + '.' : ''}</span>
							<span class="font-bold" class:text-white={i === (loadedMoves.length ? ply - 1 : history.length - 1)}>{m.san}</span>
						</button>
					{/each}
					{#if displayMoves.length === 0}
						<p class="px-2 py-3 text-xs text-[#52525b]">No moves yet. Play on the board or load a PGN.</p>
					{/if}
				</div>
			</div>

			<div class="card p-4">
				<div class="flex items-center justify-between gap-2">
					<button class="btn btn-secondary h-10 px-3 text-xs" onclick={() => step(Math.max(0, ply - 1))} disabled={!loadedMoves.length || ply === 0}>Prev</button>
					<span class="text-xs font-bold text-[#71717a]">{loadedMoves.length ? `${ply} / ${loadedMoves.length}` : `${history.length} plies`}</span>
					<button class="btn btn-secondary h-10 px-3 text-xs" onclick={() => step(Math.min(loadedMoves.length, ply + 1))} disabled={!loadedMoves.length || ply >= loadedMoves.length}>Next</button>
				</div>
				<p class="mt-3 text-center text-[10px] text-[#52525b]">FEN: <span class="font-mono">{fen}</span></p>
			</div>
		</div>
	</div>
</div>
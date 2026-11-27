<script>
	import { Chess } from 'chess.js';
	import ChessPiece from './ChessPiece.svelte';
	import { fly } from 'svelte/transition';

	let {
		fen,
		orientation = 'w',
		interactive = false,
		onMove = () => {},
		lastMove = null,
		shake = false,
		class: cls = ''
	} = $props();

	let selected = $state(null);
	let dragFrom = $state(null);

	let chess = $derived(new Chess(fen));
	let turn = $derived(chess.turn());

	let board = $derived.by(() => {
		const rows = [];
		for (let r = 0; r < 8; r++) {
			for (let f = 0; f < 8; f++) {
				const file = orientation === 'w' ? f : 7 - f;
				const rank = orientation === 'w' ? 7 - r : r;
				const name = String.fromCharCode(97 + file) + (rank + 1);
				const piece = chess.get(name);
				rows.push({
					name,
					piece,
					light: (file + rank) % 2 === 1,
					showRank: f === 0,
					showFile: r === 7,
					coordRank: rank + 1,
					coordFile: String.fromCharCode(97 + file)
				});
			}
		}
		return rows;
	});

	let legalTargets = $derived.by(() => {
		if (!selected) return new Set();
		return new Set(chess.moves({ square: selected, verbose: true }).map((m) => m.to));
	});

	let checkSquare = $derived.by(() => {
		if (!chess.isCheck()) return null;
		for (const row of board) {
			if (row.piece?.type === 'K' && row.piece.color === turn) return row.name;
		}
		return null;
	});

	function attempt(from, to, promotion = 'q') {
		if (!interactive) return;
		const move = chess.moves({ square: from, verbose: true }).find((m) => m.to === to);
		if (!move) return false;
		onMove(from, to, move.promotion || promotion);
		selected = null;
		dragFrom = null;
		return true;
	}

	function click(name) {
		if (!interactive) return;
		const piece = chess.get(name);
		if (selected) {
			if (name === selected) {
				selected = null;
				return;
			}
			if (attempt(selected, name)) return;
		}
		if (piece && piece.color === turn) selected = name;
		else selected = null;
	}

	function dragStart(event, name) {
		if (!interactive) return;
		const piece = chess.get(name);
		if (!piece || piece.color !== turn) {
			event.preventDefault();
			return;
		}
		dragFrom = name;
		selected = name;
		event.dataTransfer?.setData('text/plain', name);
		if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
	}

	function dragOver(event) {
		if (!interactive) return;
		event.preventDefault();
		if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
	}

	function drop(event, name) {
		if (!interactive) return;
		event.preventDefault();
		const from = dragFrom || event.dataTransfer?.getData('text/plain');
		if (from) attempt(from, name);
		dragFrom = null;
	}
</script>

<div class="{cls} {shake ? 'shake' : ''}">
	<div class="board-grid relative">
		{#each board as b}
			<button
				type="button"
				class="relative flex items-center justify-center"
				class:sq-light={b.light}
				class:sq-dark={!b.light}
				class:sq-last={lastMove && (lastMove.from === b.name || lastMove.to === b.name)}
				class:sq-selected={selected === b.name}
				class:sq-check={checkSquare === b.name}
				class:sq-legal={legalTargets.has(b.name)}
				draggable={interactive && b.piece?.color === turn}
				ondragstart={(event) => dragStart(event, b.name)}
				ondragover={dragOver}
				ondrop={(event) => drop(event, b.name)}
				onclick={() => click(b.name)}
				aria-label={b.name}
			>
				{#if b.showRank}
					<span class="coord coord-rank" class:coord-light={b.light}>{b.coordRank}</span>
				{/if}
				{#if b.showFile}
					<span class="coord coord-file" class:coord-light={b.light}>{b.coordFile}</span>
				{/if}
				{#if b.piece}
					<span class="piece-wrap" in:fly={{ y: -7, duration: 170 }}>
						<ChessPiece type={b.piece.type} color={b.piece.color} class="piece-svg" />
					</span>
				{/if}
			</button>
		{/each}
	</div>
</div>
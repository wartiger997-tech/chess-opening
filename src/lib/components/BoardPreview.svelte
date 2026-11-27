<script>
	import { Chess } from 'chess.js';
	import ChessPiece from './ChessPiece.svelte';
	let { fen, orientation = 'w', class: cls = '' } = $props();
	let board = $derived.by(() => {
		const c = new Chess(fen);
		const rows = [];
		for (let r = 0; r < 8; r++) {
			for (let f = 0; f < 8; f++) {
				const file = orientation === 'w' ? f : 7 - f;
				const rank = orientation === 'w' ? 7 - r : r;
				const sq = c.get(String.fromCharCode(97 + file) + (rank + 1));
				rows.push({ color: sq?.color, type: sq?.type, light: (file + rank) % 2 === 1 });
			}
		}
		return rows;
	});
</script>

<div class="board-grid {cls}" aria-hidden="true">
	{#each board as b}
		<div class="relative flex items-center justify-center" class:sq-light={b.light} class:sq-dark={!b.light}>
			{#if b.type}
				<ChessPiece type={b.type} color={b.color} class="piece-svg" />
			{/if}
		</div>
	{/each}
</div>
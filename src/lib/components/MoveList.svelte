<script>
	import Icon from './Icon.svelte';

	let { moves = [], ply = 0, class: cls = '' } = $props();
	let listEl;

	let rows = $derived.by(() => {
		const out = [];
		for (let i = 0; i < moves.length; i += 2) {
			out.push({
				n: i / 2 + 1,
				w: moves[i] ? { san: moves[i], index: i } : null,
				b: moves[i + 1] ? { san: moves[i + 1], index: i + 1 } : null
			});
		}
		return out;
	});

	$effect(() => {
		const active = listEl?.querySelector('[data-active="true"]');
		active?.scrollIntoView({ block: 'nearest' });
	});
</script>

<div class={cls}>
	<div class="flex items-center justify-between px-1 pb-2.5">
		<div class="flex items-center gap-2">
			<span class="grid h-6 w-6 place-items-center rounded-md bg-[#101013] text-[#60a5fa] ring-1 ring-[#26262b]"><Icon name="book" size={13} /></span>
			<h3 class="text-sm font-black text-white">Moves</h3>
		</div>
		<span class="text-[10px] font-bold uppercase tracking-wider text-[#52525b]">{ply} / {moves.length} plies</span>
	</div>

	<div bind:this={listEl} class="max-h-[420px] overflow-auto rounded-xl bg-[#0d0d10] p-1.5 ring-1 ring-[#1f1f25] no-scrollbar">
		{#if rows.length === 0}
			<p class="px-3 py-6 text-center text-xs text-[#52525b]">No moves yet.</p>
		{/if}
		{#each rows as row (row.n)}
			<div class="grid grid-cols-[1.8rem_1fr_1fr] items-center gap-1 rounded-lg px-1 py-0.5 odd:bg-white/[0.015]">
				<span class="pl-1 text-[11px] font-black tabular-nums text-[#52525b]">{row.n}.</span>
				{#each [row.w, row.b] as cell}
					{#if cell}
						<div
							class="flex min-w-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] font-bold transition-colors"
							class:bg-[#1d4ed8]={cell.index === ply - 1}
							class:text-white={cell.index === ply - 1}
							class:text-[#d4d4d8]={cell.index < ply && cell.index !== ply - 1}
							class:text-[#52525b]={cell.index >= ply}
							data-active={cell.index === ply - 1}
							aria-current={cell.index === ply - 1 ? 'step' : undefined}
						>
							<span class="truncate">{cell.san}</span>
							{#if cell.index < ply && cell.index !== ply - 1}
								<span class="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/70"></span>
							{/if}
						</div>
					{:else}
						<div></div>
					{/if}
				{/each}
			</div>
		{/each}
	</div>
</div>
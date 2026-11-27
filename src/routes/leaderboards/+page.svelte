<script>
	import Icon from '$lib/components/Icon.svelte';
	const players = [
		['GM Elena Marchetti', 'GM', 'it', 2840, 184, 96],
		['GM Rafael Duarte', 'GM', 'pt', 2795, 171, 91],
		['GM Priya Nair', 'GM', 'in', 2760, 166, 89],
		['IM Clara Weiss', 'IM', 'de', 2688, 152, 84],
		['GM Tomás Ferreira', 'GM', 'br', 2651, 149, 82],
		['GM Ingrid Halvorsen', 'GM', 'no', 2610, 141, 79],
		['FM Aleksa Alimpic', 'FM', 'rs', 2544, 133, 75],
		['IM Alex Astaneh', 'IM', 'de', 2501, 128, 72]
	];
</script>

<svelte:head>
	<title>Leaderboards — ChessReps</title>
	<meta name="description" content="This week’s most consistent ChessReps players." />
</svelte:head>

<div class="page-shell py-14">
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div class="max-w-2xl">
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Leaderboards</p>
			<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">This week’s most consistent players.</h1>
			<p class="mt-4 text-[#a1a1aa]">Ranked by lines mastered and review accuracy. Illustrative data for this demo.</p>
		</div>
		<span class="chip">Week 48</span>
	</div>

	<div class="card mt-8 overflow-x-auto">
		<table class="w-full min-w-[640px] text-sm">
			<thead>
				<tr class="border-b border-[#1f1f25] text-left text-xs font-bold text-[#71717a]">
					<th class="p-4">#</th><th class="p-4">Player</th><th class="p-4">Title</th><th class="p-4 text-right">Rating</th><th class="p-4 text-right">Lines</th><th class="p-4 text-right">Accuracy</th>
				</tr>
			</thead>
			<tbody>
				{#each players as [name, title, country, rating, lines, acc], i}
					<tr class="border-b border-[#1f1f25] last:border-0">
						<td class="p-4 font-black" class:text-amber-400={i === 0} class:text-[#71717a]={i > 0}>{i + 1}</td>
						<td class="p-4"><div class="flex items-center gap-2.5"><span class="grid h-8 w-8 place-items-center rounded-full bg-[#26262b] text-[10px] font-black ring-1 ring-[#3a3a44]">{title}</span><span class="font-bold">{name}</span><span class="text-[10px] text-[#52525b]">{country.toUpperCase()}</span></div></td>
						<td class="p-4 text-[#a1a1aa]">{title}</td>
						<td class="p-4 text-right font-bold">{rating}</td>
						<td class="p-4 text-right">{lines}</td>
						<td class="p-4 text-right text-emerald-400">{acc}%</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
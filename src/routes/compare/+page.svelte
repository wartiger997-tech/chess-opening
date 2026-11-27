<script>
	import Icon from '$lib/components/Icon.svelte';
	const rows = [
		['Learn by playing the moves', true, false, false],
		['Spaced repetition scheduling', true, false, false],
		['Progress sync across devices', true, false, false],
		['Community-created courses', true, false, false],
		['Titled authors and original plans', true, true, true],
		['Works on web, iOS and Android', true, false, true],
		['Free first line of every course', true, false, false]
	];
</script>

<svelte:head>
	<title>Compare — ChessReps</title>
	<meta name="description" content="How playing the moves compares with books and video courses." />
</svelte:head>

<div class="page-shell py-14">
	<div class="max-w-2xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Compare</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Books inform. Trainers build memory.</h1>
		<p class="mt-4 text-[#a1a1aa]">A quick, honest comparison of the ways players usually learn openings.</p>
	</div>

	<div class="card mt-9 overflow-x-auto">
		<table class="w-full min-w-[640px] text-sm">
			<thead>
				<tr class="border-b border-[#1f1f25] text-left">
					<th class="p-5 font-bold text-[#71717a]">Feature</th>
					<th class="p-5 text-center font-black text-white">ChessReps</th>
					<th class="p-5 text-center font-bold text-[#a1a1aa]">Books / PDFs</th>
					<th class="p-5 text-center font-bold text-[#a1a1aa]">Video courses</th>
				</tr>
			</thead>
			<tbody>
				{#each rows as [label, a, b, c]}
					<tr class="border-b border-[#1f1f25] last:border-0">
						<td class="p-5 font-bold text-[#d4d4d8]">{label}</td>
						<td class="p-5 text-center">{#if a}<Icon name="check" size={18} class="mx-auto text-emerald-400" />{:else}<span class="text-[#52525b]">—</span>{/if}</td>
						<td class="p-5 text-center">{#if b}<Icon name="check" size={18} class="mx-auto text-emerald-400" />{:else}<span class="text-[#52525b]">—</span>{/if}</td>
						<td class="p-5 text-center">{#if c}<Icon name="check" size={18} class="mx-auto text-emerald-400" />{:else}<span class="text-[#52525b]">—</span>{/if}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="mt-10 grid gap-5 md:grid-cols-3">
		{#each [
			['book', 'Read once', 'A book gives you the map. It cannot ask you for the next move.'],
			['play', 'Play every line', 'The board waits for your move. That small friction is what builds memory.'],
			['refresh', 'Come back at the right time', 'A review queue decides what you see today, so you do not have to.']
		] as [icon, t, d]}
			<div class="card p-6">
				<span class="grid h-10 w-10 place-items-center rounded-lg bg-[#101013] text-[#60a5fa] ring-1 ring-[#26262b]"><Icon name={icon} size={19} /></span>
				<h3 class="mt-4 font-black">{t}</h3>
				<p class="mt-2 text-sm text-[#a1a1aa]">{d}</p>
			</div>
		{/each}
	</div>
</div>
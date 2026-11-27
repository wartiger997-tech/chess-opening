<script>
	import Icon from './Icon.svelte';
	import ChessPiece3D from './ChessPiece3D.svelte';
	const cols = [
		{ title: 'Product', links: [['Openings', '/openings'], ['Community', '/community'], ['Plans', '/plans'], ['Trainer', '/openings']] },
		{ title: 'Company', links: [['About', '/about'], ['Contact', '/contact'], ['Careers', '/contact'], ['Press', '/contact']] },
		{ title: 'Resources', links: [['Compare', '/compare'], ['Leaderboards', '/leaderboards'], ['Analysis', '/analysis'], ['Love notes', '/love']] }
	];
</script>

<footer class="mt-24 border-t border-[#1f1f25] bg-[#0b0b0e]">
	<div class="page-shell py-14">
		<div class="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
			<div>
				<a href="/" class="flex items-center gap-2.5">
					<span class="grid h-9 w-9 place-items-center rounded-xl bg-[#1b1b20] ring-1 ring-[#33333d]"><ChessPiece3D id="footer-knight" class="h-6 w-6" /></span>
					<span class="text-[19px] font-black">ChessReps</span>
				</a>
				<p class="mt-4 max-w-xs text-sm leading-relaxed text-[#a1a1aa]">
					Learn chess openings by playing the moves. Spaced repetition, titled authors, and a board that
					never lets you forget a line.
				</p>
				<div class="mt-5 flex gap-2">
					<a href="/love" class="btn btn-secondary h-9 w-9" aria-label="Love notes"><Icon name="heart" size={16} /></a>
					<a href="/contact" class="btn btn-secondary h-9 w-9" aria-label="Email"><Icon name="mail" size={16} /></a>
				</div>
			</div>
			{#each cols as col}
				<div>
					<h4 class="text-sm font-black text-white">{col.title}</h4>
					<ul class="mt-4 space-y-2.5">
						{#each col.links as [label, href]}
							<li><a href={href} class="text-sm text-[#a1a1aa] hover:text-white">{label}</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
		<div class="mt-12 flex flex-col gap-3 border-t border-[#1f1f25] pt-6 text-xs text-[#71717a] sm:flex-row sm:items-center sm:justify-between">
			<p>© {new Date().getFullYear()} ChessReps clone — an independent demo project.</p>
			<p>Made for players who would rather play the moves than read about them.</p>
		</div>
	</div>
</footer>
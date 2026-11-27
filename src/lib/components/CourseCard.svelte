<script>
	import { Chess } from 'chess.js';
	import BoardPreview from './BoardPreview.svelte';
	import Icon from './Icon.svelte';
	let { course, progress = null } = $props();
	const pct = $derived(progress?.total ? Math.round(((progress.mastered || 0) / progress.total) * 100) : 0);
</script>

<a href={`/opening/${course.slug}`} class="card card-hover group block overflow-hidden">
	<div class="relative p-3">
		<BoardPreview fen={course.fen} orientation={course.side} class="transition-transform duration-300 group-hover:scale-[1.01]" />
		<span class="chip absolute left-5 top-5 bg-[#09090b]/85 backdrop-blur">
			<span class="h-1.5 w-1.5 rounded-full" class:bg-emerald-400={course.side === 'w'} class:bg-sky-400={course.side === 'b'}></span>
			{course.side === 'w' ? 'White' : 'Black'}
		</span>
		{#if pct > 0}
			<span class="chip absolute right-5 top-5 bg-[#09090b]/85 backdrop-blur">{pct}%</span>
		{/if}
	</div>
	<div class="px-5 pb-5 pt-2">
		<div class="flex items-start justify-between gap-3">
			<h3 class="text-[17px] font-black leading-tight text-white">{course.title}</h3>
			<Icon name="arrow-right" size={18} class="mt-1 shrink-0 text-[#52525b] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
		</div>
		<p class="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#a1a1aa]">{course.description}</p>
		<div class="mt-4 flex items-center justify-between gap-2">
			<div class="flex min-w-0 items-center gap-2">
				<span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#26262b] text-[10px] font-black text-[#d4d4d8] ring-1 ring-[#3a3a44]">
					{course.author_title}
				</span>
				<span class="truncate text-xs font-bold text-[#d4d4d8]">{course.author_name}</span>
			</div>
			<span class="chip shrink-0">{course.line_count} lines</span>
		</div>
	</div>
</a>
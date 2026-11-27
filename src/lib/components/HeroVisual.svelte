<script>
	import { Motion } from 'svelte-motion';
	import BoardPreview from './BoardPreview.svelte';
	import ChessPiece3D from './ChessPiece3D.svelte';
	import Icon from './Icon.svelte';

	let { course } = $props();
	let rx = $state(0);
	let ry = $state(0);

	function move(event) {
		const rect = event.currentTarget.getBoundingClientRect();
		const px = (event.clientX - rect.left) / rect.width - 0.5;
		const py = (event.clientY - rect.top) / rect.height - 0.5;
		ry = px * 9;
		rx = -py * 9;
	}
	function reset() {
		rx = 0;
		ry = 0;
	}
</script>

<div
	class="relative mx-auto w-full max-w-[560px] [perspective:1400px]"
	onmousemove={move}
	onmouseleave={reset}
>
	<div class="pointer-events-none absolute -inset-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_35%,#1d4ed83a,transparent_65%)] blur-2xl"></div>

	<Motion
		let:motion
		initial={{ opacity: 0, y: 10, x: -12 }}
		animate={{ opacity: 1, y: [0, -12, 0], x: 0 }}
		transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
	>
		<div use:motion class="absolute -right-4 -top-12 z-20 w-24 sm:-right-8 sm:w-28">
			<ChessPiece3D id="hero-knight" class="h-auto w-full drop-shadow-2xl" />
		</div>
	</Motion>

	<Motion
		let:motion
		initial={{ opacity: 0, y: 12 }}
		animate={{ opacity: 1, y: [0, 9, 0] }}
		transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
	>
		<div use:motion class="absolute -bottom-8 -left-5 z-20 w-16 sm:w-20">
			<svg viewBox="0 0 64 64" fill="none" class="h-auto w-full drop-shadow-2xl" aria-hidden="true">
				<defs>
					<linearGradient id="hero-pawn" x1="20" y1="8" x2="44" y2="58" gradientUnits="userSpaceOnUse">
						<stop stop-color="#f8fafc" />
						<stop offset="1" stop-color="#64748b" />
					</linearGradient>
				</defs>
				<circle cx="32" cy="16" r="9" fill="url(#hero-pawn)" stroke="#f1f5f9" stroke-width="1.2" />
				<path d="M24 27h16l-3 8 6 12H21l6-12-3-8Z" fill="url(#hero-pawn)" stroke="#f1f5f9" stroke-width="1.2" stroke-linejoin="round" />
				<path d="M18 47h28v6H18z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" />
			</svg>
		</div>
	</Motion>

	<div
		class="relative z-10 transition-transform duration-300 ease-out"
		style:transform={`rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(-1.2deg)`}
	>
		<div class="card relative overflow-hidden p-4 shadow-[0_50px_120px_-40px_#000000] ring-1 ring-white/10">
			<div class="mb-3 flex items-center justify-between gap-3 px-1">
				<div class="flex min-w-0 items-center gap-2.5">
					<span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#3f3f4a] to-[#1b1b20] text-[10px] font-black text-white ring-1 ring-white/15">
						{course?.author_title || 'GM'}
					</span>
					<div class="min-w-0">
						<p class="truncate text-sm font-black leading-none text-white">{course?.title || 'The Italian Game'}</p>
						<p class="mt-1 truncate text-[11px] text-[#71717a]">
							{course?.author_name || 'GM Elena Marchetti'} · {course?.line_count || 12} lines
						</p>
					</div>
				</div>
				<span class="chip shrink-0 bg-[#09090b]/70 backdrop-blur">
					<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
					{course?.side === 'b' ? 'Black' : 'White'}
				</span>
			</div>

			<div class="relative">
				<BoardPreview fen={course?.fen} orientation={course?.side || 'w'} class="ring-1 ring-white/10" />
				<div class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10"></div>
			</div>

			<div class="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#0c0c0f]/90 px-3 py-2.5 ring-1 ring-white/5">
				<div class="flex min-w-0 items-center gap-2 text-xs font-bold text-[#d4d4d8]">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#1d4ed8] text-[10px] font-black text-white">1</span>
					<span class="truncate">e4 e5 2. Nf3 Nc6 3. Bc4</span>
				</div>
				<span class="flex shrink-0 items-center gap-1 text-[11px] font-bold text-emerald-400">
					<Icon name="check" size={13} /> Correct
				</span>
			</div>
		</div>
	</div>

	<Motion
		let:motion
		initial={{ opacity: 0, y: 14 }}
		animate={{ opacity: 1, y: [0, -7, 0] }}
		transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
	>
		<div use:motion class="card absolute -bottom-10 left-2 z-30 hidden w-48 rotate-[2deg] p-3.5 shadow-2xl sm:block">
			<div class="flex items-center gap-1.5 text-[11px] font-bold text-[#a1a1aa]">
				<Icon name="flame" size={13} class="text-orange-400" /> 12 day streak
			</div>
			<div class="mt-2 h-2 overflow-hidden rounded-full bg-[#26262b]">
				<div class="h-full w-3/4 rounded-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8]"></div>
			</div>
			<p class="mt-2 text-[10px] text-[#71717a]">Review queue · 8 due</p>
		</div>
	</Motion>

	<Motion
		let:motion
		initial={{ opacity: 0, y: 14 }}
		animate={{ opacity: 1, y: [0, 8, 0] }}
		transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
	>
		<div use:motion class="card absolute -right-3 top-1/2 z-30 hidden w-40 -translate-y-1/2 rotate-[-3deg] p-3.5 shadow-2xl lg:block">
			<div class="flex items-center gap-2">
				<span class="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400">
					<Icon name="target" size={16} />
				</span>
				<div>
					<p class="text-[11px] font-black text-white">Accuracy</p>
					<p class="text-[10px] text-[#71717a]">last 20 reps</p>
				</div>
			</div>
			<p class="mt-2 text-2xl font-black text-white">94%</p>
		</div>
	</Motion>
</div>
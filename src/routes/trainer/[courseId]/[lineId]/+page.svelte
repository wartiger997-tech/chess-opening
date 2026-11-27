<script>
	import { Chess } from 'chess.js';
	import Chessboard from '$lib/components/Chessboard.svelte';
	import Icon from '$lib/components/Icon.svelte';

	let { data } = $props();
	const { course, line, nextLine, index, total } = data;
	const userSide = course.side;

	let chess = $state(new Chess());
	let ply = $state(0);
	let status = $state('playing');
	let wrong = $state(null);
	let hint = $state(false);
	let mistakes = $state(0);
	let lastMove = $state(null);
	let saved = $state(false);
	let shake = $state(false);

	let fen = $derived(chess.fen());
	let progress = $derived(line.moves.length ? Math.round((ply / line.moves.length) * 100) : 0);
	let turnName = $derived(chess.turn() === 'w' ? 'White' : 'Black');
	let expected = $derived(line.moves[ply] || '');
	let canPlay = $derived(status !== 'done' && chess.turn() === userSide && ply < line.moves.length);

	function applyMove(move) {
		// Replace the instance instead of mutating it: Svelte 5 reactivity tracks
		// the new object, so the board/FEN actually re-render after every move.
		const next = new Chess(chess.fen());
		const m = next.move(move);
		if (!m) return false;
		chess = next;
		lastMove = { from: m.from, to: m.to };
		ply += 1;
		hint = false;
		if (ply >= line.moves.length) finish();
		return true;
	}

	function finish() {
		status = 'done';
		if (saved) return;
		saved = true;
		fetch('/api/progress', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ courseId: course.id, lineId: line.id, lineLength: line.moves.length, mistakes })
		}).catch(() => {});
	}

	function handleMove(from, to, promotion) {
		if (!canPlay) return;
		const test = new Chess(chess.fen());
		let move;
		try {
			move = test.move({ from, to, promotion });
		} catch {
			move = null;
		}
		if (!move) {
			wrong = { from, to };
			shake = true;
			setTimeout(() => (shake = false), 400);
			return;
		}
		if (move.san !== expected) {
			wrong = { from, to };
			mistakes += 1;
			status = 'wrong';
			shake = true;
			setTimeout(() => (shake = false), 400);
			setTimeout(() => {
				status = 'playing';
				wrong = null;
			}, 1100);
			return;
		}
		applyMove(move.san);
	}

	function restart() {
		chess = new Chess();
		ply = 0;
		status = 'playing';
		wrong = null;
		hint = false;
		mistakes = 0;
		lastMove = null;
		saved = false;
	}

	$effect(() => {
		if (status === 'done') return;
		if (ply >= line.moves.length) return;
		if (chess.turn() === userSide) return;
		const expectedMove = line.moves[ply];
		const timer = setTimeout(() => {
			if (status === 'done') return;
			applyMove(expectedMove);
		}, 480);
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>{line.name} — {course.title} trainer</title>
</svelte:head>

<div class="page-shell py-8">
	<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
		<a href={`/opening/${course.slug}`} class="flex items-center gap-2 text-xs font-bold text-[#71717a] hover:text-white">
			<Icon name="arrow-right" size={14} class="rotate-180" /> {course.title}
		</a>
		<div class="flex items-center gap-2">
			<span class="chip">Line {index + 1} / {total}</span>
			<span class="chip"><span class="h-1.5 w-1.5 rounded-full" class:bg-emerald-400={userSide === 'w'} class:bg-sky-400={userSide === 'b'}></span>You play {userSide === 'w' ? 'White' : 'Black'}</span>
		</div>
	</div>

	<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
		<div>
			<div class="card p-3 sm:p-4">
				<div class="mb-3 flex items-center justify-between px-1">
					<div>
						<p class="text-sm font-black text-white">{line.name}</p>
						<p class="text-[11px] text-[#71717a]">{turnName} to move · move {Math.floor(ply / 2) + 1}</p>
					</div>
					<div class="flex items-center gap-2">
						<button class="btn btn-secondary h-9 px-3 text-xs" onclick={() => (hint = !hint)} disabled={!canPlay}><Icon name="target" size={14} /> Hint</button>
						<button class="btn btn-secondary h-9 px-3 text-xs" onclick={restart}><Icon name="refresh" size={14} /> Restart</button>
					</div>
				</div>

				<Chessboard
					{fen}
					orientation={userSide}
					interactive={canPlay}
					onMove={handleMove}
					{lastMove}
					{shake}
				/>

				<div class="mt-3 flex items-center justify-between gap-3 px-1">
					<div class="flex items-center gap-2 text-xs font-bold">
						{#if status === 'wrong'}
							<span class="text-red-400">Not that move — look again.</span>
						{:else if status === 'done'}
							<span class="text-emerald-400">Line complete!</span>
						{:else if hint}
							<span class="text-amber-300">Try <span class="rounded bg-[#26262b] px-1.5 py-0.5 font-black text-white">{expected}</span></span>
						{:else}
							<span class="text-[#71717a]">{canPlay ? 'Your move' : 'Opponent is thinking…'}</span>
						{/if}
					</div>
					<span class="text-[11px] font-bold text-[#52525b]">{mistakes} mistake{mistakes === 1 ? '' : 's'}</span>
				</div>
			</div>

			{#if status === 'done'}
				<div class="card fade-in mt-5 border-emerald-500/30 bg-emerald-500/5 p-6">
					<div class="flex items-start gap-4">
						<span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400"><Icon name="check" size={22} /></span>
						<div class="flex-1">
							<h2 class="text-lg font-black">Line complete</h2>
							<p class="mt-1 text-sm text-[#a1a1aa]">
								You played {line.moves.length} moves with {mistakes} mistake{mistakes === 1 ? '' : 's'}.
								{saved ? ' Progress saved — this line is now in your review queue.' : ' Progress is saved for this browser.'}
							</p>
							<div class="mt-4 flex flex-col gap-2 sm:flex-row">
								{#if nextLine}
									<a href={`/trainer/${course.id}/${nextLine.id}`} class="btn btn-primary h-11 px-5 text-sm">Next line <Icon name="arrow-right" size={16} /></a>
								{:else}
									<a href={`/opening/${course.slug}`} class="btn btn-primary h-11 px-5 text-sm">Back to course</a>
								{/if}
								<button class="btn btn-secondary h-11 px-5 text-sm" onclick={restart}>Play again</button>
								<a href="/dashboard/review" class="btn btn-ghost h-11 px-5 text-sm">Review queue</a>
							</div>
						</div>
					</div>
				</div>
			{/if}

			<div class="card mt-5 p-4">
				<div class="flex items-center justify-between text-xs font-bold">
					<span class="text-[#d4d4d8]">Line progress</span>
					<span class="text-[#71717a]">{ply} / {line.moves.length} plies</span>
				</div>
				<div class="mt-2.5 h-2 overflow-hidden rounded-full bg-[#26262b]">
					<div class="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] transition-all" style:width={`${progress}%`}></div>
				</div>
				{#if line.note}
					<p class="mt-4 rounded-xl bg-[#101013] p-3 text-xs leading-relaxed text-[#a1a1aa]"><span class="font-bold text-white">Idea:</span> {line.note}</p>
				{/if}
			</div>
		</div>

		<aside class="space-y-4">
			<div class="card p-4">
				<h3 class="text-sm font-black">Moves</h3>
				<div class="mt-3 max-h-[420px] space-y-1 overflow-auto pr-1 no-scrollbar">
					{#each line.moves as m, i}
						<div class="flex items-center gap-3 rounded-lg px-2 py-1.5 text-xs" class:highlight={i === ply - 1} class:text-white={i === ply - 1}>
							<span class="w-5 text-right font-bold text-[#52525b]">{i % 2 === 0 ? Math.floor(i / 2) + 1 + '.' : ''}</span>
							<span class="font-bold" class:text-[#71717a]={i >= ply} class:text-[#d4d4d8]={i < ply}>{m}</span>
							{#if i < ply}<Icon name="check" size={12} class="ml-auto text-emerald-500" />{/if}
						</div>
					{/each}
				</div>
			</div>

			<div class="card p-4">
				<h3 class="text-sm font-black">How this works</h3>
				<ul class="mt-3 space-y-2.5 text-xs leading-relaxed text-[#a1a1aa]">
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> Play the moves for {userSide === 'w' ? 'White' : 'Black'}.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> The opponent replies automatically.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> A wrong move is not accepted — try again.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> Finish the line to schedule a review.</li>
				</ul>
				{#if !data.user}
					<div class="mt-4 rounded-xl border border-[#1d4ed8]/30 bg-[#1d4ed8]/10 p-3 text-xs text-[#bfdbfe]">
						Playing as a guest. <a href="/signup?nextUrl=/dashboard" class="font-bold text-white underline underline-offset-2">Create an account</a> to sync progress.
					</div>
				{/if}
			</div>
		</aside>
	</div>
</div>
<script>
	import Icon from '$lib/components/Icon.svelte';
	let { form } = $props();
	const sample = `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O

1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6`;
</script>

<svelte:head>
	<title>Create a course — ChessReps</title>
	<meta name="description" content="Publish your own opening repertoire with PGN lines." />
</svelte:head>

<div class="page-shell py-12">
	<div class="max-w-3xl">
		<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Course creator</p>
		<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Publish your repertoire.</h1>
		<p class="mt-4 text-[#a1a1aa]">Paste PGN lines, give the course a name, and it appears in the community. Every line is validated on the board before publishing.</p>
	</div>

	<div class="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
		<div class="card p-6">
			{#if form?.error}
				<div class="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{form.error}</div>
			{/if}
			<form method="POST" action="/course-creator/new?/create" class="space-y-4">
				<div>
					<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="title">Course title</label>
					<input id="title" name="title" class="input" placeholder="e.g. My favourite Italian repertoire" value={form?.title || ''} required minlength="3" />
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="description">Short description</label>
					<textarea id="description" name="description" class="input min-h-20" placeholder="What is the plan? Who is it for?" value={form?.description || ''}></textarea>
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="side">Which side does this course teach?</label>
					<select id="side" name="side" class="input" value={form?.side || 'w'}>
						<option value="w">White</option>
						<option value="b">Black</option>
					</select>
				</div>
				<div>
					<div class="mb-1.5 flex items-center justify-between">
						<label class="text-xs font-bold text-[#a1a1aa]" for="pgn">PGN lines</label>
						<button type="button" class="text-[11px] font-bold text-[#60a5fa]" onclick={() => { const el = document.getElementById('pgn'); if (el) el.value = sample; }}>Insert example</button>
					</div>
					<textarea id="pgn" name="pgn" class="input min-h-64 font-mono text-xs" placeholder={sample} required>{form?.pgn || ''}</textarea>
					<p class="mt-1.5 text-[11px] text-[#52525b]">Separate lines with a blank line. Each line must start from the standard initial position.</p>
				</div>
				<button class="btn btn-primary h-12 w-full text-sm" type="submit"><Icon name="upload" size={16} /> Publish course</button>
			</form>
		</div>

		<aside class="space-y-4">
			<div class="card p-5">
				<h2 class="text-sm font-black">Tips for a good course</h2>
				<ul class="mt-3 space-y-2.5 text-xs leading-relaxed text-[#a1a1aa]">
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> 6–20 lines is a good first course.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> Add a short plan to each line in the description.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> Check the moves with a board before publishing.</li>
					<li class="flex gap-2"><Icon name="check" size={14} class="mt-0.5 shrink-0 text-emerald-400" /> Give the course a clear, searchable title.</li>
				</ul>
			</div>
			<div class="card p-5">
				<h2 class="text-sm font-black">Example</h2>
				<pre class="mt-3 overflow-auto rounded-xl bg-[#101013] p-3 text-[10px] leading-relaxed text-[#a1a1aa]">{sample}</pre>
			</div>
		</aside>
	</div>
</div>
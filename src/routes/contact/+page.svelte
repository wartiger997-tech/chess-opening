<script>
	import Icon from '$lib/components/Icon.svelte';
	let { form } = $props();
</script>

<svelte:head>
	<title>Contact — ChessReps</title>
	<meta name="description" content="Get in touch with the ChessReps team." />
</svelte:head>

<div class="page-shell py-14">
	<div class="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
		<div>
			<p class="text-xs font-black uppercase tracking-[0.18em] text-[#60a5fa]">Contact</p>
			<h1 class="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Talk to a human.</h1>
			<p class="mt-4 text-[#a1a1aa]">Questions about a course, a bug, or a feature you want? Send a note. This demo does not send email, but the form validates and confirms.</p>
			<div class="mt-8 space-y-3 text-sm">
				<div class="flex items-center gap-3"><span class="grid h-9 w-9 place-items-center rounded-lg bg-[#101013] ring-1 ring-[#26262b]"><Icon name="mail" size={17} /></span><span class="text-[#a1a1aa]">hello@chessreps.example</span></div>
				<div class="flex items-center gap-3"><span class="grid h-9 w-9 place-items-center rounded-lg bg-[#101013] ring-1 ring-[#26262b]"><Icon name="clock" size={17} /></span><span class="text-[#a1a1aa]">Usually replies within one working day</span></div>
			</div>
		</div>

		<div class="card p-6">
			{#if form?.ok}
				<div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
					<p class="font-black text-emerald-300">Message received.</p>
					<p class="mt-1 text-sm text-[#a1a1aa]">Thanks for writing. In a production app this would land in the support inbox.</p>
				</div>
			{:else}
				{#if form?.error}<div class="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{form.error}</div>{/if}
				<form method="POST" action="/contact?/send" class="space-y-4">
					<div>
						<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="email">Email</label>
						<input id="email" name="email" type="email" required class="input" placeholder="you@example.com" value={form?.email || ''} />
					</div>
					<div>
						<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="topic">Topic</label>
						<select id="topic" name="topic" class="input">
							<option>General question</option>
							<option>Course suggestion</option>
							<option>Bug report</option>
							<option>Billing</option>
						</select>
					</div>
					<div>
						<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="message">Message</label>
						<textarea id="message" name="message" required minlength="5" class="input min-h-32" placeholder="How can we help?" value={form?.message || ''}></textarea>
					</div>
					<button class="btn btn-primary h-12 w-full text-sm" type="submit">Send message <Icon name="arrow-right" size={16} /></button>
				</form>
			{/if}
		</div>
	</div>
</div>
<script>
	import Icon from '$lib/components/Icon.svelte';
	let { data, form } = $props();
</script>

<svelte:head>
	<title>Sign in — ChessReps</title>
	<meta name="description" content="Sign in to sync your chess opening progress." />
</svelte:head>

<div class="page-shell grid min-h-[70vh] items-center gap-10 py-14 lg:grid-cols-2">
	<div class="mx-auto w-full max-w-md">
		<div class="card p-7">
			<div class="mb-6 flex items-center gap-2.5">
				<span class="grid h-10 w-10 place-items-center rounded-xl bg-[#1b1b20] text-xl ring-1 ring-[#33333d]">♞</span>
				<div>
					<h1 class="text-xl font-black">{data.mode === 'signup' ? 'Create your account' : 'Welcome back'}</h1>
					<p class="text-xs text-[#71717a]">{data.mode === 'signup' ? 'Start your 7-day free trial' : 'Sign in to sync your progress'}</p>
				</div>
			</div>

			{#if form?.error}
				<div class="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{form.error}</div>
			{/if}

			<form method="POST" action={data.mode === 'signup' ? '/signup?/signup' : '/signin?/signin'} class="space-y-3.5">
				{#if data.mode === 'signup'}
					<div>
						<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="displayName">Display name</label>
						<input id="displayName" name="displayName" class="input" placeholder="How should we call you?" />
					</div>
				{/if}
				<div>
					<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="email">Email</label>
					<input id="email" name="email" type="email" required class="input" placeholder="you@example.com" value={form?.email || ''} />
				</div>
				<div>
					<label class="mb-1.5 block text-xs font-bold text-[#a1a1aa]" for="password">Password</label>
					<input id="password" name="password" type="password" required minlength="8" class="input" placeholder="At least 8 characters" />
				</div>
				<button class="btn btn-primary h-12 w-full text-sm" type="submit">
					{data.mode === 'signup' ? 'Start for free' : 'Sign in'} <Icon name="arrow-right" size={16} />
				</button>
			</form>

			<p class="mt-5 text-center text-xs text-[#71717a]">
				{#if data.mode === 'signup'}
					Already have an account? <a href="/signin" class="font-bold text-white">Sign in</a>
				{:else}
					New here? <a href="/signup" class="font-bold text-white">Create an account</a>
				{/if}
			</p>
		</div>
		<p class="mt-4 text-center text-[11px] text-[#52525b]">Demo project — no payment is collected and no email is sent.</p>
	</div>

	<div class="hidden lg:block">
		<div class="relative mx-auto max-w-md">
			<div class="absolute -inset-8 rounded-full bg-[#1d4ed8]/20 blur-3xl"></div>
			<div class="card relative rotate-[-1deg] p-5">
				<p class="text-xs font-black uppercase tracking-[0.16em] text-[#60a5fa]">Your first week</p>
				<h2 class="mt-2 text-2xl font-black">Seven days. Every opening.</h2>
				<ul class="mt-5 space-y-3 text-sm text-[#a1a1aa]">
					{#each ['Unlimited access to every course', 'Spaced repetition and review queue', 'Community courses and the course creator', 'Cancel in one click, no questions asked'] as t}
						<li class="flex items-start gap-2.5"><Icon name="check" size={16} class="mt-0.5 shrink-0 text-emerald-400" />{t}</li>
					{/each}
				</ul>
				<div class="mt-6 rounded-xl bg-[#101013] p-4">
					<div class="flex items-center justify-between text-xs font-bold"><span class="text-[#71717a]">Then</span><span class="text-white">$34.99 / year</span></div>
					<p class="mt-1 text-[11px] text-[#52525b]">Only $2.92 per month. Reminder before the trial ends.</p>
				</div>
			</div>
		</div>
	</div>
</div>
<script>
	import Icon from './Icon.svelte';
	import ChessPiece3D from './ChessPiece3D.svelte';
	import { page } from '$app/state';

	let { data } = $props();
	let open = $state(false);
	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/openings', label: 'Openings' },
		{ href: '/community', label: 'Community' },
		{ href: '/plans', label: 'Plans' },
		{ href: '/about', label: 'About' }
	];
</script>

<header class="sticky top-0 z-50 border-b border-[#1f1f25] bg-[#09090b]/85 backdrop-blur-xl">
	<div class="page-shell flex h-16 items-center justify-between gap-4">
		<a href="/" class="flex items-center gap-2.5">
			<span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-[#26262b] to-[#161619] ring-1 ring-[#33333d]"><ChessPiece3D id="nav-knight" class="h-6 w-6" /></span>
			<span class="text-[19px] font-black tracking-tight">ChessReps</span>
		</a>

		<nav class="hidden items-center gap-1 md:flex">
			{#each links as l}
				<a
					href={l.href}
					class="rounded-lg px-3 py-2 text-sm font-bold transition-colors"
					class:bg-[#1b1b20]={page.url.pathname === l.href}
					class:text-white={page.url.pathname === l.href}
					class:text-[#a1a1aa]={page.url.pathname !== l.href}
					>{l.label}</a
				>
			{/each}
		</nav>

		<div class="hidden items-center gap-2 md:flex">
			{#if data.user}
				<a href="/dashboard" class="btn btn-ghost h-10 px-4 text-sm">Dashboard</a>
				<form method="POST" action="/signin?/signout">
					<button class="btn btn-secondary h-10 px-4 text-sm" type="submit">Sign out</button>
				</form>
			{:else}
				<a href="/signin" class="btn btn-ghost h-10 px-4 text-sm">Sign in</a>
				<a href="/signup?nextUrl=/plans" class="btn btn-primary h-10 px-4 text-sm">Start for free</a>
			{/if}
		</div>

		<button
			class="grid h-10 w-10 place-items-center rounded-lg text-white md:hidden"
			onclick={() => (open = !open)}
			aria-label="Toggle menu"
		>
			<Icon name={open ? 'x' : 'menu'} size={22} />
		</button>
	</div>

	{#if open}
		<div class="border-t border-[#1f1f25] bg-[#0d0d10] px-4 py-3 md:hidden">
			<div class="flex flex-col">
				{#each links as l}
					<a href={l.href} onclick={() => (open = false)} class="rounded-lg px-3 py-3 text-sm font-bold text-[#d4d4d8]">{l.label}</a>
				{/each}
				{#if data.user}
					<a href="/dashboard" class="rounded-lg px-3 py-3 text-sm font-bold text-[#d4d4d8]">Dashboard</a>
					<form method="POST" action="/signin?/signout">
						<button class="w-full rounded-lg px-3 py-3 text-left text-sm font-bold text-[#d4d4d8]" type="submit">Sign out</button>
					</form>
				{:else}
					<a href="/signin" class="rounded-lg px-3 py-3 text-sm font-bold text-[#d4d4d8]">Sign in</a>
					<a href="/signup?nextUrl=/plans" class="btn btn-primary mt-2 h-11 text-sm">Start for free</a>
				{/if}
			</div>
		</div>
	{/if}
</header>
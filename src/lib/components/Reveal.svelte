<script>
	import { Motion } from 'svelte-motion';

	let { children, delay = 0, y = 22, class: cls = '' } = $props();
	let visible = $state(false);
	let host;

	$effect(() => {
		if (typeof IntersectionObserver === 'undefined') {
			visible = true;
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					visible = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
		);
		if (host) observer.observe(host);
		return () => observer.disconnect();
	});
</script>

<Motion
	let:motion
	initial={{ opacity: 0, y }}
	animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
	transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
>
	<div use:motion bind:this={host} class={cls}>
		{@render children()}
	</div>
</Motion>
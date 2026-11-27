<script>
	import { Motion } from 'svelte-motion';

	let { children, class: cls = '', max = 7 } = $props();
	let rotateX = $state(0);
	let rotateY = $state(0);

	function move(event) {
		const rect = event.currentTarget.getBoundingClientRect();
		const px = (event.clientX - rect.left) / rect.width - 0.5;
		const py = (event.clientY - rect.top) / rect.height - 0.5;
		rotateY = px * max * 2;
		rotateX = -py * max * 2;
	}

	function reset() {
		rotateX = 0;
		rotateY = 0;
	}
</script>

<Motion
	let:motion
	animate={{ rotateX, rotateY }}
	whileHover={{ scale: 1.015 }}
	whileTap={{ scale: 0.995 }}
	transition={{ type: 'spring', stiffness: 260, damping: 22 }}
	style={{ transformPerspective: 1200 }}
>
	<div
		use:motion
		class={cls}
		onmousemove={move}
		onmouseleave={reset}
	>
		{@render children()}
	</div>
</Motion>
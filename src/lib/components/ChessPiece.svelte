<script>
	let { type = 'p', color = 'w', class: cls = '' } = $props();
	const white = color === 'w';
	const fill = white ? '#f8fafc' : '#1e293b';
	const stroke = white ? '#475569' : '#cbd5e1';
	const detail = white ? '#94a3b8' : '#64748b';
</script>

<svg
	class={cls}
	viewBox="0 0 45 45"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	aria-hidden="true"
>
	<g fill={fill} stroke={stroke} stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
		{#if type === 'p'}
			<circle cx="22.5" cy="10.5" r="4.6" />
			<path d="M17.2 16h10.6l-2.1 5.2 4.1 11.3H15.2l4.1-11.3L17.2 16Z" />
			<path d="M13 32.5h19v4H13z" />
		{:else if type === 'r'}
			<path d="M11.5 7.5h5.2v4.2h3.1V7.5h5.4v4.2h3.1V7.5h5.2v8.2l-3.1 3.1v10.4l3.1 3.8h-21l3.1-3.8V18.8l-3.1-3.1V7.5Z" />
			<path d="M11.5 32.5h22v4h-22z" />
			<path d="M15.5 18.8h14" stroke={detail} />
		{:else if type === 'n'}
			<path d="M15.2 7.8c-2.1 0-3.8 1.1-4.8 2.8L7.2 16l2.7 1.9-1.8 4.4h4.5l1.6-2.7c1.7 1.6 4 2.6 6.6 2.6 4.7 0 8.5 3.8 8.5 8.5H9.2v3.2h26.6v-3.2c0-7.3-4.8-13.5-11.3-15.7l1.6-5-5-.9-2.3 3-.9-4.8-2.7.5Z" />
			<path d="M13.5 33.2h19.8" stroke={detail} />
			<circle cx="17.2" cy="14.2" r="1.15" fill={detail} stroke="none" />
		{:else if type === 'b'}
			<circle cx="22.5" cy="6.8" r="2.6" />
			<path d="M22.5 9.8c-4.2 3.2-7.2 7.3-7.2 11.4 0 3.1 2.1 5.2 5.2 5.2h4c3.1 0 5.2-2.1 5.2-5.2 0-4.1-3-8.2-7.2-11.4Z" />
			<path d="M18.2 26.4h8.6l2.1 6.1H16.1l2.1-6.1Z" />
			<path d="M13 32.5h19v4H13z" />
			<path d="M22.5 13.2v8.2" stroke={detail} />
		{:else if type === 'q'}
			<circle cx="8.8" cy="11.2" r="2.2" />
			<circle cx="16" cy="8.2" r="2.2" />
			<circle cx="22.5" cy="6.8" r="2.2" />
			<circle cx="29" cy="8.2" r="2.2" />
			<circle cx="36.2" cy="11.2" r="2.2" />
			<path d="M8.8 13.4l5.1 8.2h17.2l5.1-8.2-5.3 3.1-3.1-6.2-3.2 6.2-3.3-6.2-3.3 6.2-3.2-6.2-3.1 6.2-5.3-3.1Z" />
			<path d="M15.2 24.2h14.6l2.2 8.3H13l2.2-8.3Z" />
			<path d="M12 32.5h21v4H12z" />
			<path d="M16.5 27.8h12" stroke={detail} />
		{:else if type === 'k'}
			<path d="M22.5 3.5v6.2M19.4 6.6h6.2" stroke={stroke} stroke-width="1.8" />
			<path d="M11.8 13.6l4.1 3.1 3.1-5.2 3.5 5.2 3.5-5.2 3.1 5.2 4.1-3.1-2.1 10.2H13.9l-2.1-10.2Z" />
			<path d="M15.2 25.8h14.6l2.2 6.7H13l2.2-6.7Z" />
			<path d="M12 32.5h21v4H12z" />
			<path d="M16.5 29.2h12" stroke={detail} />
		{/if}
	</g>
</svg>
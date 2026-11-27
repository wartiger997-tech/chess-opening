<script>
	let { type = 'p', color = 'w', class: cls = '' } = $props();
	const white = color === 'w';
	const gradId = `pc-${color}`;
	const stroke = white ? '#6b7280' : '#8a8a8a';
	const detail = white ? '#ffffff' : '#a3a3a3';
	const shade = white ? '#94a3b8' : '#000000';
</script>

<svg
	class={cls}
	viewBox="0 0 45 45"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	aria-hidden="true"
>
	<defs>
		<linearGradient id={gradId} x1="12" y1="6" x2="34" y2="40" gradientUnits="userSpaceOnUse">
			{#if white}
				<stop stop-color="#ffffff" />
				<stop offset="0.55" stop-color="#f1f5f9" />
				<stop offset="1" stop-color="#cbd5e1" />
			{:else}
				<stop stop-color="#4a4a4a" />
				<stop offset="0.55" stop-color="#262626" />
				<stop offset="1" stop-color="#0a0a0a" />
			{/if}
		</linearGradient>
		<linearGradient id={`${gradId}-base`} x1="12" y1="32" x2="34" y2="38" gradientUnits="userSpaceOnUse">
			{#if white}
				<stop stop-color="#e2e8f0" />
				<stop offset="1" stop-color="#94a3b8" />
			{:else}
				<stop stop-color="#3f3f3f" />
				<stop offset="1" stop-color="#111111" />
			{/if}
		</linearGradient>
	</defs>

	<g fill={`url(#${gradId})`} stroke={stroke} stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">
		{#if type === 'p'}
			<circle cx="22.5" cy="10.2" r="4.7" />
			<path d="M17.1 15.8h10.8l-2.2 5.4 4.2 11.4H15.1l4.2-11.4-2.2-5.4Z" />
			<path d="M12.8 32.2h19.4v4.2H12.8z" fill={`url(#${gradId}-base)`} />
			<path d="M19.4 17.4h6.2" stroke={detail} stroke-width="1" opacity="0.55" />
		{:else if type === 'r'}
			<path d="M11.2 7.2h5.4v4.3h3.2V7.2h5.4v4.3h3.2V7.2h5.4v8.4l-3.2 3.2v10.6l3.2 3.9H11.2l3.2-3.9V18.8l-3.2-3.2V7.2Z" />
			<path d="M11.2 32.2h22.6v4.2H11.2z" fill={`url(#${gradId}-base)`} />
			<path d="M15.2 18.8h14.6M15.2 29.4h14.6" stroke={detail} stroke-width="1" opacity="0.45" />
		{:else if type === 'n'}
			<path d="M15.4 7.4c-2.2 0-4 1.2-5 3L7 16.2l2.8 2-1.9 4.6h4.7l1.7-2.8c1.8 1.7 4.1 2.7 6.8 2.7 4.8 0 8.7 3.9 8.7 8.7H9l0 3.3h27v-3.3c0-7.5-4.9-13.8-11.6-16.1l1.7-5.1-5.2-.9-2.4 3.1-.9-5-2.9.5Z" />
			<path d="M13.2 33.2h20.2" stroke={detail} stroke-width="1" opacity="0.45" />
			<circle cx="17.4" cy="13.8" r="1.2" fill={shade} stroke="none" />
			<path d="M18.2 11.2c1.8-.6 3.4-.4 4.8.4" stroke={detail} stroke-width="1" opacity="0.5" />
		{:else if type === 'b'}
			<circle cx="22.5" cy="6.4" r="2.7" />
			<path d="M22.5 9.4c-4.4 3.3-7.5 7.6-7.5 11.8 0 3.2 2.2 5.4 5.4 5.4h4.2c3.2 0 5.4-2.2 5.4-5.4 0-4.2-3.1-8.5-7.5-11.8Z" />
			<path d="M18 26.2h9l2.2 6.2H15.8L18 26.2Z" />
			<path d="M12.8 32.2h19.4v4.2H12.8z" fill={`url(#${gradId}-base)`} />
			<path d="M22.5 12.8v8.6" stroke={detail} stroke-width="1.1" opacity="0.65" />
			<path d="M19.2 23.4h6.6" stroke={shade} stroke-width="0.9" opacity="0.5" />
		{:else if type === 'q'}
			<circle cx="8.4" cy="10.8" r="2.3" />
			<circle cx="15.7" cy="7.8" r="2.3" />
			<circle cx="22.5" cy="6.4" r="2.3" />
			<circle cx="29.3" cy="7.8" r="2.3" />
			<circle cx="36.6" cy="10.8" r="2.3" />
			<path d="M8.4 13.2l5.3 8.4h17.6l5.3-8.4-5.5 3.2-3.2-6.4-3.3 6.4-3.4-6.4-3.4 6.4-3.3-6.4-3.2 6.4-5.5-3.2Z" />
			<path d="M15 24.2h15l2.3 8.2H12.7L15 24.2Z" />
			<path d="M11.8 32.2h21.4v4.2H11.8z" fill={`url(#${gradId}-base)`} />
			<path d="M16.2 27.6h12.6" stroke={detail} stroke-width="1" opacity="0.5" />
			<circle cx="22.5" cy="19.2" r="1.1" fill={shade} stroke="none" opacity="0.55" />
		{:else if type === 'k'}
			<path d="M22.5 3.2v6.4M19.3 6.4h6.4" stroke={stroke} stroke-width="1.9" />
			<path d="M11.6 13.4l4.2 3.2 3.2-5.4 3.5 5.4 3.5-5.4 3.2 5.4 4.2-3.2-2.2 10.4H13.8l-2.2-10.4Z" />
			<path d="M15 25.8h15l2.3 6.4H12.7L15 25.8Z" />
			<path d="M11.8 32.2h21.4v4.2H11.8z" fill={`url(#${gradId}-base)`} />
			<path d="M16.2 29.2h12.6" stroke={detail} stroke-width="1" opacity="0.5" />
			<path d="M22.5 15.2v6.2" stroke={detail} stroke-width="1" opacity="0.45" />
		{/if}
	</g>
</svg>
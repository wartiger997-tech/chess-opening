<script>
	let { class: cls = '', id = 'knight' } = $props();
</script>

<svg class={cls} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
	<defs>
		<linearGradient id={`${id}-body`} x1="18" y1="10" x2="48" y2="58" gradientUnits="userSpaceOnUse">
			<stop stop-color="#f8fafc" />
			<stop offset="0.45" stop-color="#cbd5e1" />
			<stop offset="1" stop-color="#64748b" />
		</linearGradient>
		<linearGradient id={`${id}-edge`} x1="12" y1="50" x2="52" y2="60" gradientUnits="userSpaceOnUse">
			<stop stop-color="#94a3b8" />
			<stop offset="1" stop-color="#334155" />
		</linearGradient>
		<filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%">
			<feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#000" flood-opacity="0.45" />
		</filter>
	</defs>
	<g filter={`url(#${id}-shadow)`}>
		<path
			d="M23 12c-2.8 0-5.2 1.4-6.7 3.7l-5.1 8.1 3.6 2.5-2.4 6.1h6.1l2.2-3.6c2.3 2.2 5.4 3.5 8.9 3.5 6.3 0 11.4 5.1 11.4 11.4h-25v4.1h34v-4.1c0-9.9-6.4-18.3-15.3-21.3l2.2-6.8-6.7-1.2-3.1 4.1-1.2-6.4-2.2 0.1z"
			fill={`url(#${id}-body)`}
			stroke="#f1f5f9"
			stroke-width="1.2"
			stroke-linejoin="round"
		/>
		<path d="M14 51.7h34v4.1H14z" fill={`url(#${id}-edge)`} />
		<circle cx="27.5" cy="20" r="1.6" fill="#0f172a" />
		<path d="M20 31.5c4.8 1.2 8.2 4.4 9.6 8.7" stroke="#f8fafc" stroke-width="1.4" stroke-linecap="round" opacity="0.7" />
	</g>
</svg>
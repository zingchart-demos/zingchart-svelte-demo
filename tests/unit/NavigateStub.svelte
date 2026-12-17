<script>
	// Stand-in for svelte-router-spa's Navigate, which needs a live router
	export let to = ''
	export let title = ''
	export let styles = ''
</script>

<a href={to} {title} class={styles}><slot /></a>

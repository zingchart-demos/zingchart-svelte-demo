<script>
	import Prism from 'prismjs'
	import {showCode, modules} from '../stores'

	export let currentRoute

	// Needs the 'svelte' grammar registered (see main.js)
	$: code = $modules[currentRoute.name].code
	$: html = Prism.highlight(code, Prism.languages.svelte, 'svelte')

</script>

{#if $showCode}
	<div class="codeview"><pre class="language-svelte"><code class="language-svelte">{@html html}</code></pre></div>
{/if}

<style>

.codeview {
	text-align: left;
	white-space: pre;
	font-family: monospace;
	tab-size: 2;
}

</style>
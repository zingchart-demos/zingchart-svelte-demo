<script context="module">
	import {vi} from 'vitest'
	export const execSpy = vi.fn()
	let last = {}
	export const props = () => last
	export const setProps = (p) => { last = p }
</script>

<script>
	// The demos call chart.exec(...) on the bound component instance
	export function exec(...args) { return execSpy(...args) }
	$: setProps($$props)
</script>

<script>
	import {onMount} from 'svelte'
	import {routes} from './routes'
	import {currentPath} from './router'
	import MainLayout from './layouts/layout.svelte'
	import {modules, pubDate, version} from './stores'

	// Load all of the code files and the
  // publish-info file
  async function getCodeAndInfo() {
    try {
      for(let [path, mod] of Object.entries($modules)) {
        const resp = await fetch('code/' + mod.file)
        $modules[path].code = await resp.text()
      }

      const resp = await fetch('publish-info.json')
      const info = await resp.json()

			$pubDate = info.date
      $version = info.version
    } catch(err) {
      console.log(err)
    }
  }

	onMount(() => getCodeAndInfo())

	// Unknown paths fall back to the first demo
	$: route = routes.find(r => r.name === $currentPath) || routes[0]
	$: currentRoute = {name: route.name, path: route.name}

</script>

<div class="app">
	<MainLayout {currentRoute} component={route.component} />
</div>

<style>

.app {
	text-align: center;
}

</style>
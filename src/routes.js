import Simple from './demos/Simple.svelte'
import Dynamic from './demos/Dynamic.svelte'
import Events from './demos/Events.svelte'
import License from './demos/License.svelte'
import Methods from './demos/Methods.svelte'
import ModuleChart from './demos/ModuleChart.svelte'
import ModuleDrag from './demos/ModuleDrag.svelte'

// `name` matches the keys of the `modules` store
const routes = [
	{name: '/', component: Simple},
	{name: '/dynamic', component: Dynamic},
	{name: '/events', component: Events},
	{name: '/license', component: License},
	{name: '/methods', component: Methods},
	{name: '/module_chart', component: ModuleChart},
	{name: '/module_drag', component: ModuleDrag}
]

export {routes}

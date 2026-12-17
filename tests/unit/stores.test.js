import {get} from 'svelte/store'
import {modules, gitBlob, gitIssues, github, showCode} from '../../src/stores'
import {routes} from '../../src/routes'

describe('stores', () => {
	it('derives GitHub URLs from the repo URL', () => {
		expect(get(gitBlob)).toBe(get(github) + '/blob/main/src/demos/')
		expect(get(gitIssues)).toBe(get(github) + '/issues')
	})

	it('showCode defaults to false', () => {
		expect(get(showCode)).toBe(false)
	})

	it('every module has the fields the UI needs', () => {
		for (const [path, mod] of Object.entries(get(modules))) {
			expect(path.startsWith('/')).toBe(true)
			for (const key of ['label', 'text', 'info', 'file'])
				expect(mod[key], `${path}.${key}`).toBeTruthy()
			expect(mod.file).toMatch(/\.svelte$/)
		}
	})
})

describe('routes', () => {
	it('has a route for every module', () => {
		const names = routes.map(r => (r.name === '/' ? '/' : '/' + r.name)).sort()
		expect(names).toEqual(Object.keys(get(modules)).sort())
	})
})

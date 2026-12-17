import {render, screen, fireEvent} from '@testing-library/svelte'
import {vi} from 'vitest'
import {get} from 'svelte/store'
import {modules, showCode, gitBlob} from '../../src/stores'
import TopButtonBar from '../../src/components/TopButtonBar.svelte'
import DemoTitleBar from '../../src/components/DemoTitleBar.svelte'
import CodeButtonBar from '../../src/components/CodeButtonBar.svelte'
import CodeView from '../../src/components/CodeView.svelte'
import Footer from '../../src/components/Footer.svelte'
import TopHeader from '../../src/components/TopHeader.svelte'
import {pubDate, version} from '../../src/stores'

// The router passes the full path as the route name
const route = (name) => ({name, path: name})

describe('TopButtonBar', () => {
	it('renders one link per demo and marks the current one', () => {
		const {container} = render(TopButtonBar, {currentRoute: route('/dynamic')})
		const mods = get(modules)
		expect(container.querySelectorAll('a.navbtn')).toHaveLength(Object.keys(mods).length)
		const current = container.querySelectorAll('a.current')
		expect(current).toHaveLength(1)
		expect(current[0]).toHaveTextContent(mods['/dynamic'].label)
	})
})

describe('DemoTitleBar', () => {
	it('shows the demo text and info', () => {
		render(DemoTitleBar, {currentRoute: route('/events')})
		expect(screen.getByText(get(modules)['/events'].text)).toBeInTheDocument()
		expect(screen.getByText(get(modules)['/events'].info)).toBeInTheDocument()
	})
})

describe('CodeButtonBar', () => {
	it('toggles source visibility label and store', async () => {
		render(CodeButtonBar, {currentRoute: route('/methods')})
		const btn = screen.getByText('Show Source')
		await fireEvent.click(btn)
		expect(get(showCode)).toBe(true)
		expect(screen.getByText('Hide Source')).toBeInTheDocument()
	})

	it('opens the GitHub source for the current demo', async () => {
		const open = vi.spyOn(window, 'open').mockImplementation(() => null)
		render(CodeButtonBar, {currentRoute: route('/methods')})
		await fireEvent.click(screen.getByText('View source on GitHub'))
		expect(open).toHaveBeenCalledWith(get(gitBlob) + 'Methods.svelte', '_blank')
		open.mockRestore()
	})
})

describe('CodeView', () => {
	it('renders nothing while hidden', () => {
		const {container} = render(CodeView, {currentRoute: route('/')})
		expect(container.querySelector('.codeview')).toBeNull()
	})

	it('renders the demo code when shown', () => {
		modules.update(m => ({...m, '/': {...m['/'], code: 'const answer = 42'}}))
		showCode.set(true)
		const {container} = render(CodeView, {currentRoute: route('/')})
		expect(container.querySelector('.codeview')).toHaveTextContent('const answer = 42')
	})
})

describe('Footer', () => {
	it('shows version and publish date', () => {
		version.set('9.9')
		pubDate.set('Jan 1, 2030')
		render(Footer, {currentRoute: route('/')})
		expect(screen.getByText('v9.9 Updated Jan 1, 2030')).toBeInTheDocument()
	})
})

describe('TopHeader', () => {
	it('links to the GitHub repo', () => {
		render(TopHeader, {currentRoute: route('/')})
		expect(screen.getByAltText('Github logo').closest('a')).toHaveAttribute('href', expect.stringContaining('github.com'))
	})
})

describe('router', () => {
	it('navigate() updates the current path and history', async () => {
		const {navigate, currentPath} = await import('../../src/router')
		navigate('/events/')
		expect(get(currentPath)).toBe('/events')
		expect(window.location.pathname).toBe('/events')
		navigate('/')
		expect(get(currentPath)).toBe('/')
	})

	it('nav links navigate without reloading', async () => {
		const {currentPath} = await import('../../src/router')
		const {container} = render(TopButtonBar, {currentRoute: route('/')})
		await fireEvent.click(container.querySelector('a[href="/methods"]'))
		expect(get(currentPath)).toBe('/methods')
	})
})

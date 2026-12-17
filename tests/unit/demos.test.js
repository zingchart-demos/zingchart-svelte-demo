import {render, screen, fireEvent} from '@testing-library/svelte'
import {vi} from 'vitest'

// ZingChart needs a real canvas/DOM; replace the wrapper with a stub
vi.mock('@zingsoft/zingchart-svelte', async () => ({
	default: (await import('./ZingChartStub.svelte')).default
}))
vi.mock('zingchart/modules-es6/zingchart-dragging.min.js', () => ({}))

import Methods from '../../src/demos/Methods.svelte'
import Events from '../../src/demos/Events.svelte'
import Dynamic from '../../src/demos/Dynamic.svelte'
import {execSpy as exec, props} from './ZingChartStub.svelte'

describe('Methods demo', () => {
	it('adds a dataset and updates the button label', async () => {
		render(Methods)
		await fireEvent.click(screen.getByText('Add dataset 2'))
		expect(exec).toHaveBeenCalledWith('addplot', expect.objectContaining({data: {values: expect.any(Array)}}))
		expect(screen.getByText('Add dataset 3')).toBeInTheDocument()
	})
})

describe('Events demo', () => {
	it('starts pending, then reports rendered and node info', async () => {
		render(Events)
		expect(screen.getByText('Chart is pending')).toBeInTheDocument()
		await props().complete()
		expect(await screen.findByText('Chart is rendered')).toBeInTheDocument()
		await props().node_mouseover({ev: 'x', plotindex: 0, nodeindex: 3})
		const pre = await screen.findByText(/Node Info/)
		expect(pre.textContent).toContain('"nodeindex": 3')
		expect(pre.textContent).not.toContain('"ev"')
	})
})

describe('Dynamic demo', () => {
	beforeEach(() => vi.useFakeTimers())
	afterEach(() => vi.useRealTimers())

	it('replaces the data every second and stops on destroy', async () => {
		const {container, unmount} = render(Dynamic)
		const read = () => container.querySelector('div > div').textContent
		const first = JSON.parse(read())
		expect(first).toHaveLength(10)
		vi.spyOn(Math, 'random').mockReturnValue(0.99)
		await vi.advanceTimersByTimeAsync(1000)
		expect(JSON.parse(read())).toEqual(Array(10).fill(9))
		unmount()
		expect(vi.getTimerCount()).toBe(0)
		Math.random.mockRestore()
	})
})

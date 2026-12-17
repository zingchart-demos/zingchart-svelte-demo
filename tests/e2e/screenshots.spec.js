import {test, expect} from '@playwright/test'

const demos = [
	{path: '/', name: 'hello-world'},
	{path: '/module_chart', name: 'us-map'},
	{path: '/module_drag', name: 'interaction'},
	{path: '/dynamic', name: 'reconfiguring'},
	{path: '/events', name: 'events'},
	{path: '/methods', name: 'methods'},
	{path: '/license', name: 'multiple-plots'}
]

test.beforeEach(async ({page}) => {
	// Deterministic "random" data and no animation so screenshots are stable
	await page.addInitScript(() => {
		let seed = 42
		Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
	})
	// The Reconfiguring demo replaces its data on a timer; freeze it
	await page.addInitScript(() => { window.setInterval = () => 0 })
	await page.emulateMedia({reducedMotion: 'reduce'})
})

async function waitForChart(page) {
	await expect(page.locator('canvas, svg').first()).toBeVisible()
	await page.waitForTimeout(1500) // let ZingChart finish its render
}

for (const {path, name} of demos) {
	test(`${name} demo looks right`, async ({page}) => {
		await page.goto(path)
		await waitForChart(page)
		await expect(page).toHaveScreenshot(`${name}.png`, {
			fullPage: true,
			animations: 'disabled',
			// the footer's version/date comes from a generated file
			mask: [page.locator('.footer')]
		})
	})
}

test('source view is visible after clicking Show Source', async ({page}) => {
	await page.goto('/')
	await waitForChart(page)
	await page.getByRole('button', {name: 'Show Source'}).click()
	await expect(page.locator('.codeview')).toContainText('ZingChart')
	await expect(page).toHaveScreenshot('hello-world-source.png', {
		fullPage: true,
		animations: 'disabled',
		mask: [page.locator('.footer')]
	})
})

test('navigation switches demos', async ({page}) => {
	await page.goto('/')
	await page.getByRole('link', {name: 'Events'}).click()
	await expect(page).toHaveURL(/\/events$/)
	await expect(page.getByText('Output from events')).toBeVisible()
})

test('info tooltip appears on hover', async ({page}) => {
	await page.goto('/')
	await waitForChart(page)
	await page.locator('.tooltip').hover()
	await expect(page.locator('.tooltiptext')).toBeVisible()
	await expect(page.locator('.titlebar')).toHaveScreenshot('tooltip.png')
})

test('interaction: dragging the green bar to half height updates the result', async ({page}) => {
	await page.goto('/module_drag')
	await waitForChart(page)
	await expect(page.getByText('Goals met 1 days this week')).toBeVisible()

	// Thursday's bar (value 50) spans y=385 (50) to y=780 (0) at x=640;
	// grab it near the top and drag down to about 25
	await page.mouse.move(640, 395)
	await page.mouse.down()
	await page.mouse.move(640, 480, {steps: 10})
	await page.mouse.move(640, 592, {steps: 10})
	await page.mouse.up()

	// 25 is below Thursday's goal of 40, so no goals are met any more
	await expect(page.getByText('Goals met 0 days this week')).toBeVisible()
	await page.mouse.move(5, 5) // park the cursor so no tooltip is captured
	await page.waitForTimeout(500)
	await expect(page).toHaveScreenshot('interaction-dragged.png', {
		fullPage: true,
		animations: 'disabled',
		mask: [page.locator('.footer')]
	})
})

test('events: hovering a node logs its info', async ({page}) => {
	await page.goto('/events')
	await waitForChart(page)
	await expect(page.getByText('Chart is rendered')).toBeVisible()

	await page.mouse.move(300, 400)
	await page.mouse.move(377, 524, {steps: 5}) // the node at index 3
	await expect(page.locator('.nodeInfo')).toContainText('Node Info')
	await expect(page.locator('.nodeInfo')).toContainText('"nodeindex": 3')
	await page.waitForTimeout(500)
	await expect(page).toHaveScreenshot('events-hover.png', {
		fullPage: true,
		animations: 'disabled',
		mask: [page.locator('.footer')]
	})
})

test('methods: Add dataset 2 adds a second series', async ({page}) => {
	await page.goto('/methods')
	await waitForChart(page)

	await page.getByRole('button', {name: 'Add dataset 2'}).click()
	await expect(page.getByRole('button', {name: 'Add dataset 3'})).toBeVisible()
	await page.mouse.move(5, 5)
	await page.waitForTimeout(1500)
	await expect(page).toHaveScreenshot('methods-added.png', {
		fullPage: true,
		animations: 'disabled',
		mask: [page.locator('.footer')]
	})
})

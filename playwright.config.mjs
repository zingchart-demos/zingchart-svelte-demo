import {defineConfig} from '@playwright/test'

export default defineConfig({
	testDir: 'tests/e2e',
	snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
	use: {baseURL: 'http://localhost:5001', viewport: {width: 1280, height: 900}},
	webServer: {
		// Serve the already-built app (run `npm run build` first)
		command: 'npx sirv public -s --port 5001 --quiet',
		url: 'http://localhost:5001',
		reuseExistingServer: true
	},
	expect: {toHaveScreenshot: {maxDiffPixelRatio: 0.01}}
})

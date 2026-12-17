# Demo for the ZingChart zingchart-svelte wrapper

This project demonstrates creating and interacting with a ZingChart instance using Svelte.
It's written using Svelte 5 (in legacy, non-runes mode) and Svelte's starter template, with a small built-in History API router in `src/router.js`.

## Running the demo

You'll need an environment with `node` and `npm` installed.
After cloning this repository:

```
cd zingchart-svelte-demo
npm install
```

And then either 

```
npm run dev
```

for development mode (watches for file changes and reloads the app automatically) or 

```
npm run start
```

to just serve the app normally.

You should then be able to view the demo in your browser at `localhost:5000`.
## Testing

```
npm test                 # unit tests (Vitest + Testing Library, ZingChart stubbed)
npm run build            # e2e tests serve the built app from public/
npm run test:e2e         # screenshot tests (Playwright, Chromium)
npm run test:e2e:update  # regenerate baselines after an intentional UI change
```

The first time, run `npx playwright install chromium`. Baselines live in
`tests/e2e/__screenshots__/` and were captured on macOS; font rendering differs
by OS, so regenerate them if you run on another platform.

## Starting a new project

This project was bootstrapped with [Svelte template](https://github.com/sveltejs/template) via this sequence of commands:

```
npx degit sveltejs/template zingchart-svelte-demo
cd zingchart-svelte-demo
npm install -D @zingsoft/zingchart-svelte
```

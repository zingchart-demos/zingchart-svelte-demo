import '@testing-library/jest-dom'
import {beforeEach} from 'vitest'
import Prism from 'prismjs'
import {showCode} from '../../src/stores'

beforeEach(() => showCode.set(false))

// prism-svelte expects a global Prism (main.js gets it from the bundle)
globalThis.Prism = Prism
await import('prism-svelte')

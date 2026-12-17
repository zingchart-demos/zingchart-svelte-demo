/*
 * A minimal History API router (replaces svelte-router-spa, which
 * only supports Svelte 3). Paths are plain pathnames like '/events'.
 */
import {writable} from 'svelte/store'

const normalize = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

export const currentPath = writable(normalize(window.location.pathname))

window.addEventListener('popstate', () => currentPath.set(normalize(window.location.pathname)))

export function navigate(path) {
	path = normalize(path)
	if (path !== normalize(window.location.pathname)) history.pushState({}, '', path)
	currentPath.set(path)
}

/*
 * Click handler for in-app links: let the browser handle modified
 * clicks (new tab etc.), otherwise navigate without a page load.
 */
export function linkClick(event, path) {
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.button > 0) return
	event.preventDefault()
	navigate(path)
}

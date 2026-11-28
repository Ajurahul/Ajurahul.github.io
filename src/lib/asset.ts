/** Resolve a file in /public against the Vite base path so links work on GitHub Pages. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`

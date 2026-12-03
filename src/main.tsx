import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { routeFromPath } from './lib/routes'
import './styles/index.css'

// Old shared links used hash routes (#/projects/logiq). Send them to the real, crawlable URL.
const legacy = /^#\/projects\/([\w-]+)$/.exec(window.location.hash)
if (legacy) {
  window.location.replace(`${import.meta.env.BASE_URL}projects/${legacy[1]}/`)
} else {
  const container = document.getElementById('root')!
  const tree = (
    <StrictMode>
      <App route={routeFromPath(window.location.pathname)} />
    </StrictMode>
  )
  // The build prerenders every page, so hydrate; fall back to a fresh render in dev.
  if (container.hasChildNodes()) hydrateRoot(container, tree)
  else createRoot(container).render(tree)
}

import React from 'react'
import ReactDOM from 'react-dom/client'
import App, { productPages } from './App'
import './index.css'

const root = document.getElementById('root')!
const pathname = window.location.pathname
const normalizedPath = `${pathname.replace(/\/+$/, '')}/`
const page = productPages.find(({ path }) => path === normalizedPath)
if (page) document.title = page.title
const app = (
  <React.StrictMode>
    <App pathname={pathname} />
  </React.StrictMode>
)

if (root.hasChildNodes() && root.dataset.page === normalizedPath) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}

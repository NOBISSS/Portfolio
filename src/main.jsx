import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import App from './App.jsx'
import './styles.css'
import './styles/creative.css'
import './styles/polish.css'
import './styles/contact.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MDXProvider>
        <App />
      </MDXProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

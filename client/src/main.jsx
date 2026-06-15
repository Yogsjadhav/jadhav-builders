import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// StrictMode is intentionally omitted:
// AOS & Framer Motion can misbehave with double-invocation in development.
createRoot(document.getElementById('root')).render(<App />)

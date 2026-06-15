import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AOS from 'aos'

// ── CSS imports (order matters) ──────────────────────────────────────────────
import 'bootstrap/dist/css/bootstrap.min.css'
import 'aos/dist/aos.css'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/thumbs'
import 'swiper/css/free-mode'
import './assets/styles/global.css'

// ── App-level providers & routing ────────────────────────────────────────────
import { AuthProvider } from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'

// ── Persistent UI elements ────────────────────────────────────────────────────
import ScrollToTop from './components/common/ScrollToTop'
import WhatsAppButton from './components/common/WhatsAppButton'

function App() {
  // Initialise AOS scroll animations once
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 80,
      delay: 0,
    })
  }, [])

  return (
    /**
     * BrowserRouter  – enables client-side routing
     * AuthProvider   – JWT auth state available everywhere
     * ScrollToTop    – resets scroll on every route change (must be inside BrowserRouter)
     * AppRoutes      – all public + admin lazy-loaded routes
     * WhatsAppButton – persistent floating CTA on all pages
     */
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <AppRoutes />
        <WhatsAppButton />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

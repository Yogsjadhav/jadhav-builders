import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/cities', label: 'Cities' },
    { to: '/about', label: 'About' },
    { to: '/blog', label: 'Blog' },
    { to: '/testimonials', label: 'Reviews' },
    { to: '/careers', label: 'Careers' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar-custom ${scrolled ? 'scrolled' : 'transparent'}`}>
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          {/* Logo */}
          <Link to="/" className="text-decoration-none">
            <div style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>
              Jadhav <span style={{ color: '#D4AF37' }}>Builders</span>
            </div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Building Dreams. Creating Landmarks.
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="d-none d-lg-flex align-items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                {label}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="d-none d-lg-flex align-items-center gap-3">
            <a href="tel:+918888888888" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiPhone /> +91 88888 88888
            </a>
            <Link to="/contact#site-visit" className="btn-primary-gold" style={{ padding: '10px 24px', fontSize: '0.82rem' }}>
              Book Site Visit
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="d-lg-none btn p-2"
            style={{ color: 'white', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: 'rgba(11,19,43,0.98)', borderRadius: 12, marginTop: 12, overflow: 'hidden', backdropFilter: 'blur(20px)' }}
          >
            <div className="p-3">
              {navLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) => `nav-link-custom d-block py-2 ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}>
                  {label}
                </NavLink>
              ))}
              <Link to="/contact" className="btn-primary-gold d-block text-center mt-3" onClick={() => setMobileOpen(false)}>
                Book Site Visit
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

import { Link } from 'react-router-dom'
import { FiMapPin, FiPhone, FiMail, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi'

const Footer = () => {
  const cities = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Delhi', 'Noida', 'Gurugram', 'Ahmedabad', 'Chennai', 'Nashik']
  const quickLinks = [
    { to: '/', label: 'Home' }, { to: '/projects', label: 'All Projects' },
    { to: '/cities', label: 'Cities' }, { to: '/about', label: 'About Us' },
    { to: '/blog', label: 'Blog' }, { to: '/testimonials', label: 'Testimonials' },
    { to: '/careers', label: 'Careers' }, { to: '/contact', label: 'Contact' },
    { to: '/register', label: 'Admin Register' },
  ]

  return (
    <footer className="footer-main">
      <div className="container">
        <div className="row g-5 pb-5">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand-title mb-3">
              Jadhav <span>Builders</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.65)', maxWidth: 320 }}>
              Building Dreams. Creating Landmarks. For over 15 years, we have delivered premium residences across India's fastest growing cities.
            </p>
            <div className="d-flex gap-3 mt-4">
              {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', transition: 'all 0.3s', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#D4AF37'; e.currentTarget.style.color = '#0B132B' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.15)'; e.currentTarget.style.color = '#D4AF37' }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem', marginBottom: 20 }}>Quick Links</h6>
            {quickLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Cities */}
          <div className="col-lg-2 col-md-6">
            <h6 style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem', marginBottom: 20 }}>Our Cities</h6>
            {cities.map(city => (
              <Link key={city} to={`/projects?city=${city}`} className="footer-link">{city}</Link>
            ))}
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <h6 style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem', marginBottom: 20 }}>Contact Us</h6>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex gap-3 align-items-start">
                <FiMapPin style={{ color: '#D4AF37', marginTop: 3, flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                  Jadhav Builders Head Office, Baner Road, Pune - 411045, Maharashtra
                </span>
              </div>
              <div className="d-flex gap-3 align-items-center">
                <FiPhone style={{ color: '#D4AF37' }} />
                <a href="tel:+918888888888" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.85rem' }}>+91 88888 88888</a>
              </div>
              <div className="d-flex gap-3 align-items-center">
                <FiMail style={{ color: '#D4AF37' }} />
                <a href="mailto:info@jadhavbuilders.com" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.85rem' }}>info@jadhavbuilders.com</a>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-3" style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>RERA Registration</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>MahaRERA: P52100012345</div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>
            © {new Date().getFullYear()} Jadhav Builders. All Rights Reserved. | Luxury Real Estate India
          </div>
          <div className="d-flex gap-4 align-items-center">
            {['Privacy Policy', 'Terms of Use', 'Disclaimer'].map(item => (
              <a key={item} href="#" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#D4AF37'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                {item}
              </a>
            ))}
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
            <Link to="/login" style={{ fontSize: '0.82rem', color: '#D4AF37', textDecoration: 'none', fontWeight: 600 }}
              onMouseEnter={e => e.target.style.textDecoration = 'underline'}
              onMouseLeave={e => e.target.style.textDecoration = 'none'}>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

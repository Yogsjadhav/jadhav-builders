import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiMapPin } from 'react-icons/fi'
import { projectService } from '../services/projectService'
import { getCityImage } from '../utils/helpers'

const cityData = {
  Pune:      { tagline: 'The Oxford of the East',       state: 'Maharashtra' },
  Mumbai:    { tagline: 'The City of Dreams',           state: 'Maharashtra' },
  Hyderabad: { tagline: 'The City of Pearls',           state: 'Telangana'   },
  Bengaluru: { tagline: 'The Silicon Valley of India',  state: 'Karnataka'   },
  Delhi:     { tagline: 'The Capital City',             state: 'Delhi'        },
  Noida:     { tagline: 'The Modern Satellite City',    state: 'Uttar Pradesh'},
  Gurugram:  { tagline: 'The Millennium City',          state: 'Haryana'      },
  Ahmedabad: { tagline: 'The Manchester of India',      state: 'Gujarat'      },
  Chennai:   { tagline: 'The Gateway of South India',   state: 'Tamil Nadu'   },
  Nashik:    { tagline: 'The Wine Capital of India',    state: 'Maharashtra'  },
}

const FALLBACK_CITIES = [
  { _id: 'Pune',      count: 6 },
  { _id: 'Mumbai',    count: 4 },
  { _id: 'Hyderabad', count: 3 },
  { _id: 'Bengaluru', count: 3 },
  { _id: 'Delhi',     count: 2 },
  { _id: 'Noida',     count: 1 },
  { _id: 'Gurugram',  count: 2 },
  { _id: 'Ahmedabad', count: 1 },
  { _id: 'Chennai',   count: 1 },
  { _id: 'Nashik',    count: 1 },
]

const Cities = () => {
  const [cities, setCities] = useState(FALLBACK_CITIES)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const { data } = await projectService.getCities()
        if (data.cities?.length) setCities(data.cities)
      } catch { /* keep fallback */ }
    }
    fetchCities()
  }, [])

  return (
    <>
      {/* ── Page Header ── */}
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container text-center">
          <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>
            Our Presence
          </span>
          <h1 className="section-title mt-2" style={{ color: 'white' }}>
            Projects Across <span>10 Cities</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', marginTop: 12 }}>
            Luxury living in India's fastest-growing real estate markets
          </p>
        </div>
      </div>

      {/* ── City Cards ── */}
      <div style={{ background: '#F8F9FA', padding: '60px 0' }}>
        <div className="container">

          <div className="row g-4 mb-5">
            {loading ? (
              [...Array(10)].map((_, i) => (
                <div key={i} className="col-lg-3 col-md-4 col-6">
                  <div className="skeleton" style={{ height: 280, borderRadius: 20 }} />
                </div>
              ))
            ) : (
              cities.map(({ _id: city, count }, i) => (
                <div key={city} className="col-lg-3 col-md-4 col-sm-6">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Link to={`/projects?city=${city}`} style={{ textDecoration: 'none' }}>
                      <div
                        className="luxury-card"
                        style={{ position: 'relative', height: 280, borderRadius: 20, overflow: 'hidden', cursor: 'pointer' }}
                      >
                        <img
                          src={getCityImage(city)}
                          alt={city}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                          onMouseEnter={e => (e.target.style.transform = 'scale(1.1)')}
                          onMouseLeave={e => (e.target.style.transform = 'scale(1)')}
                        />
                        {/* gradient overlay */}
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,19,43,0.9), transparent 50%)' }} />

                        {/* bottom info */}
                        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
                          <div style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', fontWeight: 700, color: 'white' }}>
                            {city}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
                            {cityData[city]?.state}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#D4AF37', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <FiMapPin size={12} /> {count} {count === 1 ? 'Project' : 'Projects'}
                          </div>
                          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, color: '#D4AF37', fontSize: '0.82rem', fontWeight: 600 }}>
                            Explore <FiArrowRight size={14} />
                          </div>
                        </div>

                        {/* top badge */}
                        <div style={{ position: 'absolute', top: 16, right: 16 }}>
                          <span style={{ background: '#D4AF37', color: '#0B132B', padding: '4px 10px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700 }}>
                            {cityData[city]?.tagline?.split(' ').slice(0, 2).join(' ')}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              ))
            )}
          </div>

          {/* ── Pan-India Stats Banner ── */}
          <div className="p-5 rounded-4" style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)' }}>
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>
                  Pan-India Presence
                </span>
                <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', fontWeight: 700, color: 'white', marginTop: 12 }}>
                  Premium Real Estate Across{' '}
                  <span style={{ color: '#D4AF37' }}>India</span>
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginTop: 12, marginBottom: 0 }}>
                  From the financial capital Mumbai to the IT hub Bengaluru, Jadhav Builders delivers
                  luxury living experiences in cities that matter most.
                </p>
              </div>

              <div className="col-lg-6">
                <div className="row g-3">
                  {[
                    { num: '10',  label: 'Cities'   },
                    { num: '20+', label: 'Projects'  },
                    { num: '8K+', label: 'Families'  },
                    { num: '15+', label: 'Years'     },
                  ].map(({ num, label }) => (
                    <div key={label} className="col-6">
                      <div style={{ textAlign: 'center', padding: 24, background: 'rgba(212,175,55,0.1)', borderRadius: 16, border: '1px solid rgba(212,175,55,0.2)' }}>
                        <div style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', fontWeight: 800, color: '#D4AF37' }}>
                          {num}
                        </div>
                        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginTop: 4 }}>
                          {label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Cities

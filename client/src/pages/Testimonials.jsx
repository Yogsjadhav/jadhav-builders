import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { testimonialService } from '../services/projectService'

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    testimonialService.getAll()
      .then(({ data }) => setTestimonials(data.testimonials || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container text-center">
          <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Reviews</span>
          <h1 className="section-title mt-2" style={{ color: 'white' }}>
            What Our Residents <span>Say</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', marginTop: 12 }}>
            Real stories from real families who call Jadhav Builders home.
          </p>
        </div>
      </div>

      <div style={{ background: '#F8F9FA', padding: '60px 0' }}>
        <div className="container">
          {loading ? (
            <div className="row g-4">
              {[...Array(6)].map((_, i) => <div key={i} className="col-lg-4 col-md-6"><div className="skeleton" style={{ height: 220, borderRadius: 16 }} /></div>)}
            </div>
          ) : (
            <div className="row g-4">
              {testimonials.map((t, i) => (
                <div key={t._id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i % 3 * 100}>
                  <motion.div className="testimonial-card h-100"
                    whileHover={{ y: -5, boxShadow: '0 15px 50px rgba(0,0,0,0.12)' }} transition={{ duration: 0.2 }}>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <img src={t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0B132B&color=D4AF37&size=50`}
                        alt={t.name} style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '3px solid #D4AF37' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0B132B' }}>{t.name}</div>
                        <div style={{ fontSize: '0.78rem', color: '#6c757d' }}>{t.designation}</div>
                        {t.projectName && <div style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 600 }}>{t.projectName}</div>}
                      </div>
                    </div>
                    <div className="mb-3">
                      {[...Array(5)].map((_, j) => <span key={j} style={{ color: j < t.rating ? '#D4AF37' : '#e0e0e0', fontSize: '1.1rem' }}>★</span>)}
                    </div>
                    <p style={{ fontSize: '0.88rem', lineHeight: 1.8, color: '#555' }}>"{t.review}"</p>
                    {t.city && <div style={{ marginTop: 12, fontSize: '0.78rem', color: '#6c757d' }}>📍 {t.city}</div>}
                  </motion.div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Testimonials

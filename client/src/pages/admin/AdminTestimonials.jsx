import { useState, useEffect } from 'react'
import { FiPlus, FiTrash2, FiToggleLeft, FiToggleRight } from 'react-icons/fi'
import { testimonialService } from '../../services/projectService'

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)

  const fetch = async () => {
    setLoading(true)
    testimonialService.getAll().then(({ data }) => setTestimonials(data.testimonials || [])).finally(() => setLoading(false))
  }
  useEffect(() => { fetch() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return
    await testimonialService.delete(id)
    fetch()
  }

  const toggleFeatured = async (id, current) => {
    await testimonialService.update(id, { isFeatured: !current })
    fetch()
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B' }}>Testimonials</h2>
        <button className="btn-primary-gold d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
          <FiPlus /> Add Testimonial
        </button>
      </div>
      <div className="row g-4">
        {loading ? (
          [...Array(6)].map((_, i) => <div key={i} className="col-lg-4 col-md-6"><div className="skeleton" style={{ height: 200, borderRadius: 16 }} /></div>)
        ) : testimonials.map(t => (
          <div key={t._id} className="col-lg-4 col-md-6">
            <div style={{ background: 'white', borderRadius: 16, padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', borderLeft: '4px solid #D4AF37', height: '100%' }}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <img src={t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&size=40&background=0B132B&color=D4AF37`}
                  alt={t.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{t.designation}</div>
                </div>
              </div>
              <div className="mb-2">{[...Array(5)].map((_, j) => <span key={j} style={{ color: j < t.rating ? '#D4AF37' : '#e0e0e0' }}>★</span>)}</div>
              <p style={{ fontSize: '0.82rem', color: '#555', lineHeight: 1.6 }}>{t.review?.slice(0, 120)}...</p>
              {t.projectName && <div style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 600 }}>{t.projectName} · {t.city}</div>}
              <div className="d-flex gap-2 mt-3 pt-3" style={{ borderTop: '1px solid #f0f0f0' }}>
                <button onClick={() => toggleFeatured(t._id, t.isFeatured)}
                  style={{ flex: 1, background: t.isFeatured ? 'rgba(212,175,55,0.2)' : '#f8f9fa', border: 'none', borderRadius: 8, padding: '8px', cursor: 'pointer', color: t.isFeatured ? '#D4AF37' : '#6c757d', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: '0.8rem' }}>
                  {t.isFeatured ? <FiToggleRight size={14} /> : <FiToggleLeft size={14} />} {t.isFeatured ? 'Featured' : 'Feature'}
                </button>
                <button onClick={() => handleDelete(t._id)}
                  style={{ background: '#fce4ec', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', color: '#c62828' }}>
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminTestimonials

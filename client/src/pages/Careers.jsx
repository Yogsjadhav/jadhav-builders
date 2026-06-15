import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiClock, FiArrowRight, FiX } from 'react-icons/fi'
import api from '../services/api'

const Careers = () => {
  const [careers, setCareers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [applyForm, setApplyForm] = useState({ name: '', email: '', phone: '', coverLetter: '' })
  const [applying, setApplying] = useState(false)
  const [applySuccess, setApplySuccess] = useState(false)

  useEffect(() => {
    api.get('/careers')
      .then(({ data }) => setCareers(data.careers || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleApply = async (e) => {
    e.preventDefault()
    setApplying(true)
    try {
      await api.post(`/careers/${selected._id}/apply`, applyForm)
      setApplySuccess(true)
    } catch { alert('Error submitting application') }
    finally { setApplying(false) }
  }

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container text-center">
          <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Join Our Team</span>
          <h1 className="section-title mt-2" style={{ color: 'white' }}>Careers at <span>Jadhav Builders</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>
            Build your career while we build India's finest residences.
          </p>
        </div>
      </div>

      {/* Why Join */}
      <section style={{ background: '#F8F9FA', padding: '60px 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Why Join <span>Us?</span></h2>
          </div>
          <div className="row g-4 mb-5">
            {[
              { icon: '🏆', title: 'Industry Leaders', desc: 'Work with one of India\'s most respected real estate brands.' },
              { icon: '📈', title: 'Growth Opportunities', desc: 'Structured career paths with fast-track promotions for performers.' },
              { icon: '💰', title: 'Competitive Pay', desc: 'Industry-best compensation packages with performance bonuses.' },
              { icon: '🌍', title: 'Pan-India Exposure', desc: 'Opportunity to work across 10 cities on marquee projects.' },
            ].map((item, i) => (
              <div key={i} className="col-md-3 col-6" data-aos="fade-up" data-aos-delay={i * 80}>
                <div style={{ background: 'white', borderRadius: 20, padding: '28px 20px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', height: '100%' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{item.icon}</div>
                  <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 8 }}>{item.title}</div>
                  <div style={{ fontSize: '0.85rem', color: '#6c757d', lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Job Listings */}
          <div className="text-center mb-4">
            <h2 className="section-title">Open <span>Positions</span></h2>
            <div className="gold-divider mx-auto mt-2" />
          </div>

          {loading ? (
            <div className="row g-4">{[...Array(4)].map((_, i) => <div key={i} className="col-12"><div className="skeleton" style={{ height: 100, borderRadius: 16 }} /></div>)}</div>
          ) : careers.length === 0 ? (
            <div className="text-center py-5">
              <div style={{ fontSize: '3rem' }}>🔍</div>
              <h4 className="mt-3">No open positions at the moment</h4>
              <p style={{ color: '#6c757d' }}>Check back soon or send us your resume at careers@jadhavbuilders.com</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {careers.map((career, i) => (
                <motion.div key={career._id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }} viewport={{ once: true }}
                  style={{ background: 'white', borderRadius: 16, padding: '24px 28px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', borderLeft: '4px solid #D4AF37', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                    <div>
                      <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 6 }}>{career.title}</h5>
                      <div className="d-flex flex-wrap gap-3" style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                        <span className="d-flex align-items-center gap-1"><FiBriefcase size={13} /> {career.department}</span>
                        <span className="d-flex align-items-center gap-1"><FiMapPin size={13} /> {career.location}</span>
                        <span className="d-flex align-items-center gap-1"><FiClock size={13} /> {career.type}</span>
                        {career.experience && <span>🎯 {career.experience}</span>}
                        {career.salary && <span>💰 {career.salary}</span>}
                      </div>
                    </div>
                    <button onClick={() => { setSelected(career); setApplySuccess(false) }} className="btn-primary-gold d-flex align-items-center gap-2" style={{ fontSize: '0.85rem', padding: '10px 24px' }}>
                      Apply Now <FiArrowRight size={14} />
                    </button>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#555', marginTop: 12, lineHeight: 1.7 }}>{career.description?.slice(0, 200)}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Apply Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} onClick={() => setSelected(null)} />
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 500, position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ padding: '24px 28px', background: '#0B132B', borderRadius: '20px 20px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <div style={{ fontFamily: 'Playfair Display', fontSize: '1.3rem', fontWeight: 700, color: 'white' }}>Apply for Position</div>
                <div style={{ color: '#D4AF37', fontSize: '0.9rem', marginTop: 4 }}>{selected.title}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 34, height: 34, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiX size={16} />
              </button>
            </div>
            <div style={{ padding: '28px' }}>
              {applySuccess ? (
                <div className="text-center py-3">
                  <div style={{ fontSize: '3rem' }}>🎉</div>
                  <h5 style={{ color: '#0B132B', marginTop: 12 }}>Application Submitted!</h5>
                  <p style={{ color: '#6c757d' }}>We'll review your application and get back to you soon.</p>
                  <button onClick={() => setSelected(null)} className="btn-primary-gold mt-2">Close</button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="luxury-form">
                  <div className="d-flex flex-column gap-3">
                    <div>
                      <label>Full Name *</label>
                      <input className="form-control" value={applyForm.name} onChange={e => setApplyForm({ ...applyForm, name: e.target.value })} required />
                    </div>
                    <div>
                      <label>Email *</label>
                      <input className="form-control" type="email" value={applyForm.email} onChange={e => setApplyForm({ ...applyForm, email: e.target.value })} required />
                    </div>
                    <div>
                      <label>Phone *</label>
                      <input className="form-control" type="tel" value={applyForm.phone} onChange={e => setApplyForm({ ...applyForm, phone: e.target.value })} required />
                    </div>
                    <div>
                      <label>Cover Letter</label>
                      <textarea className="form-control" rows={4} value={applyForm.coverLetter} onChange={e => setApplyForm({ ...applyForm, coverLetter: e.target.value })} placeholder="Tell us why you're a great fit..." />
                    </div>
                    <button type="submit" className="btn-primary-gold" disabled={applying} style={{ textAlign: 'center' }}>
                      {applying ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}

export default Careers

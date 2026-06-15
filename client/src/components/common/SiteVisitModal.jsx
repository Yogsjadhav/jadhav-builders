import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { contactService } from '../../services/projectService'

const SiteVisitModal = ({ isOpen, onClose, projectName = '' }) => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', projectName, visitDate: '', visitTime: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await contactService.siteVisit({ ...form, projectName: form.projectName || projectName })
      setSuccess(true)
      setTimeout(() => { onClose(); setSuccess(false); setForm({ name: '', phone: '', email: '', projectName, visitDate: '', visitTime: '', message: '' }) }, 2000)
    } catch {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
            style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 520, position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ padding: '28px 32px', background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', borderRadius: '20px 20px 0 0' }}>
              <div style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>Book Site Visit</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginTop: 4 }}>Schedule a visit to experience luxury firsthand</div>
              <button onClick={onClose} style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                <FiX size={18} />
              </button>
            </div>

            <div style={{ padding: '28px 32px' }}>
              {success ? (
                <div className="text-center py-4">
                  <div style={{ fontSize: 3 + 'rem' }}>✅</div>
                  <h5 className="mt-3" style={{ color: '#0B132B' }}>Site Visit Booked!</h5>
                  <p style={{ color: '#6c757d' }}>Our team will confirm your appointment shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="luxury-form">
                  <div className="row g-3">
                    <div className="col-12">
                      <label>Full Name *</label>
                      <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" required />
                    </div>
                    <div className="col-md-6">
                      <label>Mobile Number *</label>
                      <input className="form-control" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" required />
                    </div>
                    <div className="col-md-6">
                      <label>Email Address</label>
                      <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
                    </div>
                    <div className="col-12">
                      <label>Project</label>
                      <input className="form-control" value={form.projectName || projectName} onChange={e => setForm({ ...form, projectName: e.target.value })} placeholder="Which project?" />
                    </div>
                    <div className="col-md-6">
                      <label>Preferred Date</label>
                      <input className="form-control" type="date" value={form.visitDate} onChange={e => setForm({ ...form, visitDate: e.target.value })} min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="col-md-6">
                      <label>Preferred Time</label>
                      <select className="form-select" value={form.visitTime} onChange={e => setForm({ ...form, visitTime: e.target.value })}>
                        <option value="">Select Time</option>
                        {['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-primary-gold w-100" disabled={loading} style={{ textAlign: 'center', display: 'block' }}>
                        {loading ? 'Booking...' : 'Book My Site Visit'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default SiteVisitModal

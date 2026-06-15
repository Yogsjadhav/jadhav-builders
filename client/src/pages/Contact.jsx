import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheck } from 'react-icons/fi'
import { contactService } from '../services/projectService'

const offices = [
  { city: 'Pune (Head Office)', address: 'Jadhav Builders House, Baner Road, Pune - 411045', phone: '+91 20 4567 8900', email: 'pune@jadhavbuilders.com' },
  { city: 'Mumbai', address: '14th Floor, Nariman Point, Mumbai - 400021', phone: '+91 22 6789 0123', email: 'mumbai@jadhavbuilders.com' },
  { city: 'Hyderabad', address: 'Mindspace IT Park, Gachibowli, Hyderabad - 500032', phone: '+91 40 2345 6789', email: 'hyderabad@jadhavbuilders.com' },
  { city: 'Bengaluru', address: '3rd Floor, UB City, Vittal Mallya Road, Bengaluru - 560001', phone: '+91 80 4567 8901', email: 'bengaluru@jadhavbuilders.com' },
  { city: 'Delhi', address: 'DLF Cyber Greens, Sector 25A, Gurugram - 122002', phone: '+91 11 4567 8902', email: 'delhi@jadhavbuilders.com' },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await contactService.submit(form)
      setSuccess(true)
      setForm({ name: '', phone: '', email: '', subject: '', message: '' })
    } catch { alert('Error sending message. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container text-center">
          <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Get In Touch</span>
          <h1 className="section-title mt-2" style={{ color: 'white' }}>
            Contact <span>Us</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', marginTop: 12 }}>
            Our expert team is ready to help you find your dream home.
          </p>
        </div>
      </div>

      <div style={{ background: '#F8F9FA', padding: '60px 0' }}>
        <div className="container">
          <div className="row g-5">
            {/* Form */}
            <div className="col-lg-7" data-aos="fade-right">
              <div className="card border-0 shadow-sm p-4 p-md-5" style={{ borderRadius: 24 }}>
                <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 8 }}>Send Us a Message</h3>
                <p style={{ color: '#6c757d', marginBottom: 28, fontSize: '0.9rem' }}>Fill the form and our team will get back within 24 hours.</p>

                {success ? (
                  <div className="text-center py-5">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: 80, height: 80, background: '#28a745', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                      <FiCheck size={36} color="white" />
                    </motion.div>
                    <h4 style={{ color: '#0B132B' }}>Message Sent Successfully!</h4>
                    <p style={{ color: '#6c757d' }}>We'll get back to you within 24 hours.</p>
                    <button onClick={() => setSuccess(false)} className="btn-primary-gold mt-3">Send Another</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="luxury-form">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label>Full Name *</label>
                        <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" required />
                      </div>
                      <div className="col-md-6">
                        <label>Mobile Number *</label>
                        <input className="form-control" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" required />
                      </div>
                      <div className="col-md-6">
                        <label>Email Address *</label>
                        <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required />
                      </div>
                      <div className="col-md-6">
                        <label>Subject</label>
                        <select className="form-select" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                          <option value="">Select Subject</option>
                          <option>Project Enquiry</option>
                          <option>Site Visit</option>
                          <option>Investment Query</option>
                          <option>NRI Enquiry</option>
                          <option>General Query</option>
                          <option>Complaint/Feedback</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label>Message *</label>
                        <textarea className="form-control" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="How can we help you?" required />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-primary-gold" disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <FiSend /> {loading ? 'Sending...' : 'Send Message'}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="col-lg-5" data-aos="fade-left">
              <div className="card border-0 p-4 mb-4" style={{ borderRadius: 20, background: 'linear-gradient(135deg, #0B132B, #1a2a5e)' }}>
                <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: 'white', marginBottom: 20 }}>Quick Contact</h4>
                <div className="d-flex flex-column gap-4">
                  <div className="d-flex gap-3">
                    <div style={{ width: 44, height: 44, background: 'rgba(212,175,55,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', flexShrink: 0 }}>
                      <FiPhone size={18} />
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginBottom: 2 }}>CALL US</div>
                      <a href="tel:+918888888888" style={{ color: 'white', textDecoration: 'none', fontWeight: 600 }}>+91 88888 88888</a>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <div style={{ width: 44, height: 44, background: 'rgba(212,175,55,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', flexShrink: 0 }}>
                      <FiMail size={18} />
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginBottom: 2 }}>EMAIL US</div>
                      <a href="mailto:info@jadhavbuilders.com" style={{ color: 'white', textDecoration: 'none', fontWeight: 600 }}>info@jadhavbuilders.com</a>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <div style={{ width: 44, height: 44, background: 'rgba(212,175,55,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', flexShrink: 0 }}>
                      <FiClock size={18} />
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginBottom: 2 }}>OFFICE HOURS</div>
                      <div style={{ color: 'white', fontWeight: 600 }}>Mon–Sat: 10AM – 7PM</div>
                      <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>Sunday: 11AM – 5PM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 16 }}>Our Offices</h5>
              <div className="d-flex flex-column gap-3">
                {offices.map((office, i) => (
                  <div key={i} style={{ background: 'white', borderRadius: 16, padding: '16px 20px', boxShadow: '0 2px 15px rgba(0,0,0,0.06)', borderLeft: '3px solid #D4AF37' }}>
                    <div style={{ fontWeight: 700, color: '#0B132B', marginBottom: 4, fontSize: '0.9rem' }}>{office.city}</div>
                    <div className="d-flex gap-2 mb-1">
                      <FiMapPin size={12} style={{ color: '#D4AF37', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.8rem', color: '#6c757d' }}>{office.address}</span>
                    </div>
                    <div className="d-flex gap-3">
                      <a href={`tel:${office.phone.replace(/\s/g, '')}`} style={{ fontSize: '0.78rem', color: '#D4AF37', textDecoration: 'none' }}>📞 {office.phone}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact

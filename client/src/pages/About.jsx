import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiTarget, FiEye, FiUsers } from 'react-icons/fi'
import { teamService } from '../services/projectService'
import SiteVisitModal from '../components/common/SiteVisitModal'

const milestones = [
  { year: '2009', title: 'Foundation', desc: 'Jadhav Builders was founded in Pune with a vision to deliver premium homes.' },
  { year: '2012', title: 'First Landmark', desc: 'Delivered our first major township project in Baner, Pune — a milestone of 200 homes.' },
  { year: '2015', title: 'Multi-City Expansion', desc: 'Expanded to Mumbai and Hyderabad, establishing a pan-India footprint.' },
  { year: '2017', title: '1000+ Families', desc: 'Crossed the milestone of 1,000 happy families across our completed projects.' },
  { year: '2019', title: 'National Recognition', desc: 'Received the ET Real Estate Award for Best Luxury Developer of the Year.' },
  { year: '2021', title: 'Digital Transformation', desc: 'Launched smart home integration across all new projects and online booking platform.' },
  { year: '2023', title: '5 Million Sq Ft', desc: 'Crossed 5 million square feet of total developed space across 10 cities.' },
  { year: '2026', title: 'New Horizons', desc: '20+ active projects, 10 cities — continuing the legacy of building landmarks.' },
]

const awards = [
  'ET Real Estate Award — Best Luxury Developer (2019)',
  'CREDAI National Award — Quality Excellence (2020)',
  'Times Real Estate Award — Developer of the Year (2021)',
  'India Design Award — Best Residential Project (2022)',
  'Green Building Council — IGBC Gold Certification (2023)',
]

const About = () => {
  const [team, setTeam] = useState([])
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    teamService.getAll().then(({ data }) => setTeam(data.team || [])).catch(console.error)
  }, [])

  return (
    <>
      <SiteVisitModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>About Us</span>
              <h1 className="section-title mt-2" style={{ color: 'white', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                15 Years of Building <span>Landmark Dreams</span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, marginTop: 20, fontSize: '1.05rem' }}>
                Jadhav Builders was founded in 2009 with a singular vision: to create premium living experiences that stand the test of time. Today, we are one of India's most trusted real estate brands with a presence in 10 cities.
              </p>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', height: 380 }}>
                <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800" alt="Jadhav Builders Office"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 24, left: 24, background: '#D4AF37', color: '#0B132B', padding: '12px 24px', borderRadius: 12 }}>
                  <div style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', fontWeight: 800 }}>15+</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision, Mission, Values */}
      <section className="section-padding" style={{ background: '#F8F9FA' }}>
        <div className="container">
          <div className="row g-4">
            {[
              { icon: FiEye, title: 'Our Vision', text: 'To be India\'s most admired luxury real estate developer, creating iconic landmarks that define the skylines of tomorrow\'s cities.', color: '#0B132B' },
              { icon: FiTarget, title: 'Our Mission', text: 'To deliver premium residences that blend innovative design, superior construction quality, and world-class amenities — creating homes that inspire.', color: '#D4AF37' },
              { icon: FiAward, title: 'Our Values', text: 'Integrity in every transaction. Excellence in every detail. Commitment to every promise. These values guide everything we do at Jadhav Builders.', color: '#1a2a5e' },
            ].map(({ icon: Icon, title, text, color }, i) => (
              <div key={title} className="col-lg-4" data-aos="fade-up" data-aos-delay={i * 100}>
                <div style={{ background: 'white', borderRadius: 20, padding: 36, boxShadow: '0 5px 30px rgba(0,0,0,0.08)', borderTop: `4px solid ${color}`, height: '100%' }}>
                  <div style={{ width: 60, height: 60, background: color, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                    <Icon size={26} color="white" />
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 16 }}>{title}</h3>
                  <p style={{ color: '#6c757d', lineHeight: 1.8, fontSize: '0.95rem' }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-4" data-aos="fade-right">
              <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', height: 460 }}>
                <img src="https://randomuser.me/api/portraits/men/70.jpg" alt="Chairman"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(11,19,43,0.9), transparent)', padding: 24 }}>
                  <div style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', fontWeight: 700, color: 'white' }}>Suresh Jadhav</div>
                  <div style={{ color: '#D4AF37', fontSize: '0.85rem' }}>Chairman & Managing Director</div>
                </div>
              </div>
            </div>
            <div className="col-lg-8" data-aos="fade-left">
              <span className="section-badge">Message from the Chairman</span>
              <h2 className="section-title mt-2 mb-4">A Vision Born from <span>Passion</span></h2>
              <div style={{ borderLeft: '4px solid #D4AF37', paddingLeft: 24, marginBottom: 24 }}>
                <p style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', fontStyle: 'italic', color: '#0B132B', lineHeight: 1.7 }}>
                  "When I started Jadhav Builders in 2009, I had a simple dream: to build homes that families would be proud to live in for generations. Fifteen years later, that dream has grown into a legacy."
                </p>
              </div>
              <p style={{ color: '#6c757d', lineHeight: 1.9, marginBottom: 16 }}>
                Our journey has been one of relentless pursuit of quality, innovation, and customer satisfaction. Every project we undertake is a promise — a promise to deliver not just a home, but a lifestyle, a community, and a future.
              </p>
              <p style={{ color: '#6c757d', lineHeight: 1.9 }}>
                As we look to the future, our commitment remains unchanged: to build India's most iconic residences, in cities that matter, for families that deserve the very best. Welcome to the Jadhav Builders family.
              </p>
              <div className="mt-4 p-3 d-inline-block rounded-3" style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
                <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B' }}>Suresh Jadhav</div>
                <div style={{ fontSize: '0.82rem', color: '#D4AF37' }}>Chairman & Managing Director, Jadhav Builders</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding" style={{ background: '#F8F9FA' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-badge">Our Journey</span>
            <h2 className="section-title mt-2">Milestones That <span>Define Us</span></h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, #D4AF37, #0B132B)', transform: 'translateX(-50%)' }} className="d-none d-md-block" />
            {milestones.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className={`row mb-4 ${i % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                <div className="col-md-5">
                  <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderLeft: i % 2 === 0 ? '4px solid #D4AF37' : 'none', borderRight: i % 2 !== 0 ? '4px solid #D4AF37' : 'none' }}>
                    <div style={{ color: '#D4AF37', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'Playfair Display' }}>{m.year}</div>
                    <div style={{ fontWeight: 700, color: '#0B132B', fontSize: '1.05rem', marginTop: 4 }}>{m.title}</div>
                    <div style={{ color: '#6c757d', fontSize: '0.88rem', marginTop: 8, lineHeight: 1.7 }}>{m.desc}</div>
                  </div>
                </div>
                <div className="col-md-2 d-none d-md-flex align-items-center justify-content-center">
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#D4AF37', border: '4px solid white', boxShadow: '0 0 0 3px #D4AF37', zIndex: 1 }} />
                </div>
                <div className="col-md-5" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Recognition</span>
            <h2 className="section-title mt-2" style={{ color: 'white' }}>Awards & <span>Achievements</span></h2>
          </div>
          <div className="row g-4 justify-content-center">
            {awards.map((award, i) => (
              <div key={i} className="col-md-6 col-lg-4" data-aos="zoom-in" data-aos-delay={i * 80}>
                <div style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: 16, padding: 24, textAlign: 'center' }}>
                  <FiAward style={{ color: '#D4AF37', fontSize: '2rem', marginBottom: 12 }} size={32} />
                  <div style={{ color: 'white', fontSize: '0.9rem', lineHeight: 1.6 }}>{award}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {team.length > 0 && (
        <section className="section-padding" style={{ background: '#F8F9FA' }}>
          <div className="container">
            <div className="text-center mb-5">
              <span className="section-badge">Our People</span>
              <h2 className="section-title mt-2">The <span>Leadership Team</span></h2>
              <div className="gold-divider mx-auto" />
            </div>
            <div className="row g-4">
              {team.map((member, i) => (
                <div key={member._id} className="col-lg-3 col-md-4 col-6" data-aos="fade-up" data-aos-delay={i * 60}>
                  <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 5px 20px rgba(0,0,0,0.08)', textAlign: 'center', transition: 'all 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div style={{ height: 200, overflow: 'hidden' }}>
                      <img src={member.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=200&background=0B132B&color=D4AF37`}
                        alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                    </div>
                    <div style={{ padding: '16px 14px' }}>
                      <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1rem', color: '#0B132B' }}>{member.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#D4AF37', marginTop: 4, fontWeight: 600 }}>{member.designation}</div>
                      {member.department && <div style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: 2 }}>{member.department}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default About

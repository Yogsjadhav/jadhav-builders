import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { FiArrowDown, FiArrowRight } from 'react-icons/fi'
import ProjectCard from '../components/common/ProjectCard'
import SiteVisitModal from '../components/common/SiteVisitModal'
import { projectService, testimonialService } from '../services/projectService'
import { amenityIcons } from '../utils/helpers'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'

// ── Fallback data shown when backend is not yet connected ──
const FALLBACK_PROJECTS = [
  { _id: '1', title: 'Aranya Residences', city: 'Pune', location: 'Baner, Pune', price: '₹85 Lakhs Onwards', status: 'Ready To Move', bhkTypes: ['2 BHK', '3 BHK'], area: '1050', heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600', slug: 'aranya-residences', isFeatured: true },
  { _id: '2', title: 'Serene Heights', city: 'Mumbai', location: 'Thane, Mumbai', price: '₹1.2 Cr Onwards', status: 'Under Construction', bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1250', heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600', slug: 'serene-heights', isFeatured: true },
  { _id: '3', title: 'Grand Palms', city: 'Hyderabad', location: 'Gachibowli, Hyderabad', price: '₹95 Lakhs Onwards', status: 'New Launch', bhkTypes: ['3 BHK', '4 BHK'], area: '1450', heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600', slug: 'grand-palms', isFeatured: true },
  { _id: '4', title: 'Emerald Bay', city: 'Bengaluru', location: 'Whitefield, Bengaluru', price: '₹1.1 Cr Onwards', status: 'Ready To Move', bhkTypes: ['2 BHK', '3 BHK'], area: '1100', heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600', slug: 'emerald-bay', isFeatured: true },
  { _id: '5', title: 'Skyline One', city: 'Delhi', location: 'Dwarka, Delhi', price: '₹1.5 Cr Onwards', status: 'Under Construction', bhkTypes: ['3 BHK', '4 BHK', 'Penthouse'], area: '1600', heroImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600', slug: 'skyline-one', isFeatured: true },
  { _id: '6', title: 'Maple Grove', city: 'Pune', location: 'Kharadi, Pune', price: '₹72 Lakhs Onwards', status: 'New Launch', bhkTypes: ['1 BHK', '2 BHK', '3 BHK'], area: '850', heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600', slug: 'maple-grove', isFeatured: true },
]

const FALLBACK_TESTIMONIALS = [
  { _id: 't1', name: 'Rajesh Sharma', designation: 'Software Engineer', projectName: 'Aranya Residences', city: 'Pune', rating: 5, review: 'Exceptional quality and timely delivery. Jadhav Builders exceeded all my expectations. The amenities are world-class and the construction quality is outstanding.' },
  { _id: 't2', name: 'Priya Mehta', designation: 'Business Owner', projectName: 'Serene Heights', city: 'Mumbai', rating: 5, review: 'The best investment decision of my life. The team was transparent throughout the process and the project was delivered exactly as promised.' },
  { _id: 't3', name: 'Amit Kulkarni', designation: 'Doctor', projectName: 'Grand Palms', city: 'Hyderabad', rating: 5, review: 'Stunning architecture and premium finishes. My family absolutely loves our new home. The landscape gardens are beautiful and well-maintained.' },
]

// ── Animated Counter ──
const Counter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, end])

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count}{suffix}</span>
      <div className="stat-label">{label}</div>
    </div>
  )
}

const heroSlides = [
  { bg: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80' },
  { bg: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80' },
  { bg: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1920&q=80' },
]

const allAmenities = [
  'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Indoor Games Room',
  'Jogging Track', 'Cycling Track', "Kids' Play Area", 'Landscaped Garden',
  'CCTV Security', 'EV Charging Stations', 'Solar Power', 'Smart Home Features',
]

const whyPoints = [
  { title: 'RERA Registered', desc: 'All projects fully compliant and registered' },
  { title: 'On-Time Delivery', desc: '98% projects delivered on promised date' },
  { title: 'Premium Quality', desc: 'ISO certified construction processes' },
  { title: 'Post-Sale Service', desc: 'Dedicated customer care for lifetime' },
]

const galleryImgs = [
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6f349f14?w=500', h: 300 },
  { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500', h: 200 },
  { img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500', h: 200 },
  { img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500', h: 300 },
]

const Home = () => {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS)
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS)
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, testiRes] = await Promise.all([
          projectService.getAll({ featured: 'true', limit: 6 }),
          testimonialService.getAll({ featured: 'true' }),
        ])
        const apiProjects = projRes?.data?.projects
        const apiTestimonials = testiRes?.data?.testimonials
        if (apiProjects?.length) setProjects(apiProjects)
        if (apiTestimonials?.length) setTestimonials(apiTestimonials)
      } catch {
        // Keep fallback data — backend not running yet
      }
    }
    fetchData()
  }, [])

  return (
    <>
      <SiteVisitModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* ═══════════ HERO ═══════════ */}
      <section className="hero-section">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          style={{ position: 'absolute', inset: 0, zIndex: 1, width: '100%', height: '100%' }}
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i} style={{ width: '100%', height: '100%' }}>
              <div
                className="hero-bg"
                style={{ backgroundImage: `url(${slide.bg})`, width: '100%', height: '100%' }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="row">
            <div className="col-lg-8 col-xl-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span
                  className="section-badge mb-3 d-inline-block"
                  style={{ background: 'rgba(212,175,55,0.2)', borderColor: 'rgba(212,175,55,0.4)' }}
                >
                  India's Premium Real Estate Brand
                </span>
              </motion.div>

              <motion.h1
                className="hero-title mb-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Luxury Homes Designed<br />
                <span style={{ color: '#D4AF37' }}>For Modern Living</span>
              </motion.h1>

              <motion.p
                className="hero-subtitle mb-5"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Premium residences across India's fastest growing cities.<br />
                Building Dreams. Creating Landmarks.
              </motion.p>

              <motion.div
                className="d-flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link to="/projects" className="btn-primary-gold">
                  Explore Projects <FiArrowRight style={{ marginLeft: 8 }} />
                </Link>
                <button onClick={() => setShowModal(true)} className="btn-outline-white">
                  Book Site Visit
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        <div
          className="hero-scroll-indicator"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          role="button"
          aria-label="Scroll down"
        >
          <FiArrowDown size={28} color="rgba(255,255,255,0.7)" />
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="stats-section">
        <div className="container">
          <div className="row g-0">
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={25} suffix="+" label="Projects Delivered" />
            </div>
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={8000} suffix="+" label="Happy Families" />
            </div>
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={15} suffix="+" label="Years Experience" />
            </div>
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={10} label="Cities Presence" />
            </div>
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={5} suffix="M+" label="Sq Ft Developed" />
            </div>
            <div className="col-6 col-md-4 col-lg-2">
              <Counter end={98} suffix="%" label="Customer Satisfaction" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURED PROJECTS ═══════════ */}
      <section className="section-padding" style={{ background: '#fff' }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-badge">Our Portfolio</span>
            <h2 className="section-title mt-2">Featured <span>Projects</span></h2>
            <div className="gold-divider mx-auto" />
            <p className="section-subtitle mx-auto mt-3">
              Discover our curated collection of premium residences across India's most coveted locations.
            </p>
          </div>

          <div className="row g-4">
            {projects.map((project, i) => (
              <div key={project._id} className="col-lg-4 col-md-6">
                <ProjectCard project={project} delay={i} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/projects" className="btn-outline-gold">
              View All Projects <FiArrowRight style={{ marginLeft: 8 }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY JADHAV BUILDERS ═══════════ */}
      <section
        className="section-padding"
        style={{ background: 'linear-gradient(135deg, #0B132B 0%, #1a2a5e 100%)' }}
      >
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Text */}
            <div className="col-lg-5" data-aos="fade-right">
              <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>
                Why Choose Us
              </span>
              <h2 className="section-title mt-2 mb-4" style={{ color: 'white' }}>
                Building Trust for <span>15+ Years</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '1rem', marginBottom: 28 }}>
                Jadhav Builders stands as a symbol of trust, quality, and luxury in Indian real estate.
                Our commitment to excellence has made us the preferred choice for over 8,000 families.
              </p>
              <div className="d-flex flex-column gap-3">
                {whyPoints.map((item, i) => (
                  <motion.div
                    key={i}
                    className="d-flex gap-3 align-items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div style={{
                      width: 40, height: 40,
                      background: 'rgba(212,175,55,0.2)',
                      borderRadius: 10,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#D4AF37', flexShrink: 0, fontSize: '1.1rem',
                      border: '1px solid rgba(212,175,55,0.3)',
                    }}>✓</div>
                    <div>
                      <div style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>{item.title}</div>
                      <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }}>{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Gallery grid */}
            <div className="col-lg-7" data-aos="fade-left">
              <div className="row g-3">
                {galleryImgs.map((item, i) => (
                  <div key={i} className="col-6">
                    <div style={{ height: item.h, borderRadius: 16, overflow: 'hidden' }}>
                      <img
                        src={item.img}
                        alt=""
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                        onMouseEnter={e => (e.target.style.transform = 'scale(1.05)')}
                        onMouseLeave={e => (e.target.style.transform = 'scale(1)')}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ AMENITIES ═══════════ */}
      <section className="section-padding" style={{ background: '#F8F9FA' }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-badge">World-Class Facilities</span>
            <h2 className="section-title mt-2">Premium <span>Amenities</span></h2>
            <div className="gold-divider mx-auto" />
            <p className="section-subtitle mx-auto mt-3">
              Every community crafted to deliver a resort-style living experience.
            </p>
          </div>
          <div className="row g-3">
            {allAmenities.map((amenity, i) => (
              <div
                key={amenity}
                className="col-6 col-md-4 col-lg-3"
                data-aos="zoom-in"
                data-aos-delay={i * 50}
              >
                <div className="amenity-item">
                  <div className="amenity-icon">{amenityIcons[amenity] || '🏠'}</div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{amenity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-badge">Happy Residents</span>
            <h2 className="section-title mt-2">What Our <span>Clients Say</span></h2>
            <div className="gold-divider mx-auto" />
          </div>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            style={{ paddingBottom: 48 }}
          >
            {testimonials.map(t => (
              <SwiperSlide key={t._id}>
                <div className="testimonial-card">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <img
                      src={t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0B132B&color=D4AF37&size=50`}
                      alt={t.name}
                      style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#6c757d' }}>
                        {t.designation} · {t.projectName}
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: i < t.rating ? '#D4AF37' : '#e0e0e0', fontSize: '1rem' }}>★</span>
                    ))}
                  </div>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: '#555' }}>
                    "{t.review.slice(0, 200)}{t.review.length > 200 ? '...' : ''}"
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #f0d070 100%)', padding: '80px 0' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8" data-aos="fade-right">
              <h2 style={{
                fontFamily: 'Playfair Display',
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                fontWeight: 800, color: '#0B132B', marginBottom: 12,
              }}>
                Ready to Find Your Dream Home?
              </h2>
              <p style={{ color: 'rgba(11,19,43,0.75)', fontSize: '1.05rem', marginBottom: 0 }}>
                Book a site visit today and let our expert team guide you to your perfect luxury residence.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end" data-aos="fade-left">
              <button
                onClick={() => setShowModal(true)}
                style={{
                  background: '#0B132B', color: 'white', border: 'none',
                  padding: '16px 40px', borderRadius: 50, fontWeight: 700,
                  fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s',
                  textTransform: 'uppercase', letterSpacing: '1px',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(11,19,43,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                Book Site Visit Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

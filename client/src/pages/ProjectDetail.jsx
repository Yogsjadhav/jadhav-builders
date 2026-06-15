import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Thumbs, FreeMode, Autoplay } from 'swiper/modules'
import { FiMapPin, FiHome, FiMaximize2, FiCalendar, FiDownload, FiPhone, FiArrowRight, FiCheck } from 'react-icons/fi'
import ProjectCard from '../components/common/ProjectCard'
import SiteVisitModal from '../components/common/SiteVisitModal'
import { projectService, contactService } from '../services/projectService'
import { getStatusClass, amenityIcons } from '../utils/helpers'
import 'swiper/css/free-mode'
import 'swiper/css/thumbs'

// Fallback detailed project data
const FALLBACK_PROJECTS = {
  'aranya-residences': {
    _id: '1', title: 'Aranya Residences', slug: 'aranya-residences',
    description: 'Aranya Residences is a prestigious gated community nestled amidst lush greenery in Pune. Offering world-class amenities and thoughtfully designed homes, this project redefines luxury living. Each residence features premium fittings, spacious layouts, and stunning views of the surrounding landscape.',
    location: 'Baner, Pune', city: 'Pune', reraNumber: 'P52100012345',
    price: '₹1.2 Cr - ₹2.8 Cr', bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,100 - 2,800 sq ft',
    status: 'Ready To Move', possessionDate: 'Ready to Move', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹1.2 Cr' },
      { bhk: '3 BHK', area: '1,650 sq ft', price: '₹1.8 Cr' },
      { bhk: '4 BHK', area: '2,800 sq ft', price: '₹2.8 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Indoor Games Room', 'Jogging Track', 'Cycling Track', "Kids' Play Area", 'Landscaped Garden', 'CCTV Security', 'EV Charging Stations', 'Solar Power', 'Smart Home Features', 'Power Backup', 'Visitor Parking', 'Rainwater Harvesting'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', 'https://images.unsplash.com/photo-1600607687939-ce8a6f349f14?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
    highlights: ['RERA Registered', 'Vastu Compliant', 'Zero Down Payment Scheme', 'Flexible Payment Plans'],
    nearbyLandmarks: [
      { name: 'Baner Road', distance: '0.5 km', type: 'road' },
      { name: 'Symbiosis University', distance: '2 km', type: 'education' },
      { name: 'Balewadi High Street', distance: '3 km', type: 'shopping' },
    ],
  },
  'serene-heights': {
    _id: '2', title: 'Serene Heights', slug: 'serene-heights',
    description: 'Serene Heights offers an unparalleled living experience in the heart of Mumbai. With breathtaking sea views and state-of-the-art facilities, these luxury towers stand as a testament to architectural excellence.',
    location: 'Worli, Mumbai', city: 'Mumbai', reraNumber: 'P51900067890',
    price: '₹3.5 Cr - ₹12 Cr', bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'], area: '1,400 - 5,200 sq ft',
    status: 'Under Construction', possessionDate: 'Dec 2026', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,400 sq ft', price: '₹3.5 Cr' },
      { bhk: '3 BHK', area: '2,100 sq ft', price: '₹5.8 Cr' },
      { bhk: '4 BHK', area: '3,500 sq ft', price: '₹9 Cr' },
      { bhk: 'Penthouse', area: '5,200 sq ft', price: '₹12 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Concierge Services', 'Jogging Track', 'Cycling Track', "Kids' Play Area", 'Landscaped Garden', 'CCTV Security', 'EV Charging Stations', 'Solar Power', 'Smart Home Features'],
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200',
    highlights: ['Sea View Residences', 'Concierge Services', 'Private Terrace', 'Smart Home Automation'],
    nearbyLandmarks: [
      { name: 'Worli Sea Face', distance: '0.3 km', type: 'landmark' },
      { name: 'Bandra-Worli Sea Link', distance: '1 km', type: 'transport' },
    ],
  },
  'grand-palms': {
    _id: '3', title: 'Grand Palms', slug: 'grand-palms',
    description: 'Grand Palms is a magnificent residential township in Hyderabad. Featuring sprawling palm-lined avenues, an Olympic-size swimming pool, and over 50 lifestyle amenities, it offers a resort-style living experience.',
    location: 'Gachibowli, Hyderabad', city: 'Hyderabad', reraNumber: 'P02400034567',
    price: '₹85 L - ₹1.9 Cr', bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,050 - 2,400 sq ft',
    status: 'New Launch', possessionDate: 'Mar 2027', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,050 sq ft', price: '₹85 L' },
      { bhk: '3 BHK', area: '1,550 sq ft', price: '₹1.25 Cr' },
      { bhk: '4 BHK', area: '2,400 sq ft', price: '₹1.9 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Indoor Games Room', 'Jogging Track', 'Cycling Track', "Kids' Play Area", 'Landscaped Garden', 'CCTV Security', 'EV Charging Stations', 'Solar Power', 'Smart Home Features', 'Power Backup', 'Visitor Parking', 'Rainwater Harvesting', 'Amphitheatre', 'Yoga Deck', 'Senior Citizen Zone', 'Co-working Space'],
    images: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200',
    highlights: ['50+ Amenities', 'Olympic Pool', 'Gated Community', 'Near IT Corridor'],
    nearbyLandmarks: [
      { name: 'Gachibowli IT Hub', distance: '1 km', type: 'business' },
      { name: 'DLF Mall', distance: '2 km', type: 'shopping' },
    ],
  },
  'emerald-bay': {
    _id: '4', title: 'Emerald Bay', slug: 'emerald-bay',
    description: 'Emerald Bay is a stunning waterfront residential development in Bengaluru. Set against the backdrop of a pristine lake, it offers premium villas and apartments with unobstructed water views.',
    location: 'Sarjapur Road, Bengaluru', city: 'Bengaluru', reraNumber: 'PRM/KA/RERA/1251/446/PR/210101/004567',
    price: '₹1.5 Cr - ₹4.2 Cr', bhkTypes: ['3 BHK', '4 BHK', 'Villa'], area: '1,800 - 4,500 sq ft',
    status: 'Under Construction', possessionDate: 'Jun 2027', isFeatured: true,
    configuration: [
      { bhk: '3 BHK', area: '1,800 sq ft', price: '₹1.5 Cr' },
      { bhk: '4 BHK', area: '2,800 sq ft', price: '₹2.5 Cr' },
      { bhk: 'Villa', area: '4,500 sq ft', price: '₹4.2 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Private Jetty', 'Jogging Track', 'Cycling Track', "Kids' Play Area", 'Landscaped Garden', 'CCTV Security', 'EV Charging Stations', 'Solar Power', 'Smart Home Features'],
    images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
    highlights: ['Lake Facing', 'Private Jetty', 'Eco-Friendly Design', 'Near Infosys Campus'],
    nearbyLandmarks: [{ name: 'Infosys Campus', distance: '3 km', type: 'business' }],
  },
  'skyline-one': {
    _id: '5', title: 'Skyline One', slug: 'skyline-one',
    description: "Skyline One is Delhi's most iconic luxury residential tower. Rising 50 floors above the city, it offers panoramic views and world-class amenities.",
    location: 'Aerocity, Delhi', city: 'Delhi', reraNumber: 'DLRERA2024PR00123',
    price: '₹2.8 Cr - ₹15 Cr', bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'], area: '1,350 - 6,000 sq ft',
    status: 'New Launch', possessionDate: 'Dec 2027', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,350 sq ft', price: '₹2.8 Cr' },
      { bhk: '3 BHK', area: '2,100 sq ft', price: '₹5.5 Cr' },
      { bhk: '4 BHK', area: '3,800 sq ft', price: '₹9.5 Cr' },
      { bhk: 'Penthouse', area: '6,000 sq ft', price: '₹15 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Sky Lounge', 'Infinity Pool', 'Helipad', 'CCTV Security', 'EV Charging Stations', 'Smart Home Features'],
    images: ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200',
    highlights: ['Sky Lounge', 'Infinity Pool', 'Airport Proximity', 'Helipad'],
    nearbyLandmarks: [{ name: 'IGI Airport', distance: '2 km', type: 'transport' }],
  },
  'maple-grove': {
    _id: '6', title: 'Maple Grove', slug: 'maple-grove',
    description: 'Maple Grove is a thoughtfully planned residential community in Noida, offering a blend of comfort and luxury.',
    location: 'Sector 150, Noida', city: 'Noida', reraNumber: 'UPRERAPRJ123456',
    price: '₹75 L - ₹1.8 Cr', bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '950 - 2,200 sq ft',
    status: 'Ready To Move', possessionDate: 'Ready to Move', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '950 sq ft', price: '₹75 L' },
      { bhk: '3 BHK', area: '1,450 sq ft', price: '₹1.15 Cr' },
      { bhk: '4 BHK', area: '2,200 sq ft', price: '₹1.8 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Sports Complex', 'Jogging Track', 'CCTV Security', 'EV Charging Stations'],
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
    highlights: ['Sports Complex', 'Green Development', 'Metro Connectivity', 'IGBC Certified'],
    nearbyLandmarks: [{ name: 'Noida-Greater Noida Expressway', distance: '0.5 km', type: 'road' }],
  },
  'urban-heights': {
    _id: '11', title: 'Urban Heights', slug: 'urban-heights',
    description: "Urban Heights is a vibrant residential complex in Pune's IT hub, offering smart homes with integrated technology.",
    location: 'Hinjewadi, Pune', city: 'Pune', reraNumber: 'P52100023456',
    price: '₹72 L - ₹1.6 Cr', bhkTypes: ['1 BHK', '2 BHK', '3 BHK'], area: '700 - 1,800 sq ft',
    status: 'Under Construction', possessionDate: 'Dec 2026', isFeatured: false,
    configuration: [
      { bhk: '1 BHK', area: '700 sq ft', price: '₹72 L' },
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹1.05 Cr' },
      { bhk: '3 BHK', area: '1,800 sq ft', price: '₹1.6 Cr' },
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Gymnasium', 'Co-working Spaces', 'Smart Home Tech', 'EV Charging'],
    images: ['https://images.unsplash.com/photo-1549517045-bc93de075e53?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1549517045-bc93de075e53?w=1200',
    highlights: ['Smart Home Tech', 'Co-working Spaces', 'IT Park Access', 'EV Ready'],
    nearbyLandmarks: [{ name: 'Hinjewadi IT Park', distance: '0.8 km', type: 'business' }],
  },
  'sky-mansion': {
    _id: '12', title: 'Sky Mansion', slug: 'sky-mansion',
    description: 'Sky Mansion redefines ultra-luxury living in Mumbai. This boutique residential project offers just 24 exclusive residences with private pools and butler services.',
    location: 'Juhu, Mumbai', city: 'Mumbai', reraNumber: 'P51900078901',
    price: '₹8 Cr - ₹25 Cr', bhkTypes: ['4 BHK', 'Penthouse', 'Duplex'], area: '3,800 - 9,500 sq ft',
    status: 'New Launch', possessionDate: 'Mar 2028', isFeatured: true,
    configuration: [
      { bhk: '4 BHK', area: '3,800 sq ft', price: '₹8 Cr' },
      { bhk: 'Penthouse', area: '6,500 sq ft', price: '₹15 Cr' },
      { bhk: 'Duplex', area: '9,500 sq ft', price: '₹25 Cr' },
    ],
    amenities: ['Private Pool', 'Butler Services', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Smart Home Features'],
    images: ['https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200',
    highlights: ['Private Pool', 'Butler Services', 'Bespoke Interiors', 'Exclusive 24 Units'],
    nearbyLandmarks: [{ name: 'Juhu Beach', distance: '0.2 km', type: 'landmark' }],
  },
}

// Helper to get related projects
const getRelatedProjects = (currentSlug, city) => {
  return Object.values(FALLBACK_PROJECTS)
    .filter(p => p.slug !== currentSlug && p.city === city)
    .slice(0, 4)
}

const ProjectDetail = () => {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [callbackForm, setCallbackForm] = useState({ name: '', phone: '', message: '' })
  const [cbSuccess, setCbSuccess] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const { data } = await projectService.getById(slug)
        setProject(data.project)
        setRelated(data.related || [])
      } catch (err) {
        console.error('Failed to fetch project:', err)
        // Use fallback data when API fails
        const fallbackProject = FALLBACK_PROJECTS[slug]
        if (fallbackProject) {
          setProject(fallbackProject)
          setRelated(getRelatedProjects(slug, fallbackProject.city))
        }
      }
      finally { setLoading(false) }
    }
    fetch()
  }, [slug])

  const submitCallback = async (e) => {
    e.preventDefault()
    try {
      await contactService.callback({ ...callbackForm, projectName: project?.title, source: 'callback_request' })
      setCbSuccess(true)
      setCallbackForm({ name: '', phone: '', message: '' })
    } catch { alert('Error submitting. Please try again.') }
  }

  if (loading) return (
    <div style={{ paddingTop: 100, minHeight: '60vh' }}>
      <div className="container">
        <div className="skeleton" style={{ height: 500, borderRadius: 20, marginBottom: 24 }} />
        <div className="row g-4">
          <div className="col-lg-8"><div className="skeleton" style={{ height: 400, borderRadius: 16 }} /></div>
          <div className="col-lg-4"><div className="skeleton" style={{ height: 400, borderRadius: 16 }} /></div>
        </div>
      </div>
    </div>
  )

  if (!project) return (
    <div className="container text-center py-5" style={{ paddingTop: 120, minHeight: '60vh' }}>
      <h3>Project not found</h3>
      <Link to="/projects" className="btn-primary-gold mt-3">View All Projects</Link>
    </div>
  )

  const images = project.images?.length > 0 ? project.images : [project.heroImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800']

  return (
    <>
      <SiteVisitModal isOpen={showModal} onClose={() => setShowModal(false)} projectName={project.title} />

      {/* Hero Banner */}
      <div style={{ position: 'relative', height: 400, overflow: 'hidden', marginTop: 0 }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${project.heroImage || images[0]})`, backgroundSize: 'cover', }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(11,19,43,0.6), rgba(11,19,43,0.9))' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 120 }}>
          <div className="d-flex align-items-center gap-2 mb-3">
            <Link to="/projects" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Projects</Link>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>/</span>
            <span style={{ color: '#D4AF37', fontSize: '0.9rem' }}>{project.title}</span>
          </div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, color: 'white', marginBottom: 16 }}>
            {project.title}
          </h1>
          <div className="d-flex flex-wrap gap-3 align-items-center">
            <span className={`status-badge ${getStatusClass(project.status)}`}>{project.status}</span>
            <span className="d-flex align-items-center gap-1" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
              <FiMapPin size={14} /> {project.location}
            </span>
            <span style={{ color: '#D4AF37', fontWeight: 700, fontSize: '1.1rem' }}>{project.price}</span>
          </div>
        </div>
      </div>

      <div style={{ background: '#F8F9FA' }}>
        <div className="container py-5">
          <div className="row g-4">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Gallery */}
              <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 20, overflow: 'hidden' }}>
                <Swiper modules={[Navigation, Thumbs, Autoplay]} thumbs={{ swiper: thumbsSwiper }}
                  navigation autoplay={{ delay: 4000 }} style={{ height: 400, maxHeight: 400 }}>
                  {images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <img src={img} alt={`${project.title} ${i + 1}`} style={{ width: '100%', height: 400, objectFit: 'cover' }} />
                    </SwiperSlide>
                  ))}
                </Swiper>
                {images.length > 1 && (
                  <Swiper modules={[FreeMode, Thumbs]} onSwiper={setThumbsSwiper}
                    spaceBetween={8} slidesPerView={4} freeMode watchSlidesProgress
                    style={{ height: 90, padding: '8px 12px', background: '#fff' }}>
                    {images.map((img, i) => (
                      <SwiperSlide key={i} style={{ opacity: 0.6, cursor: 'pointer' }}>
                        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}
              </div>

              {/* Overview */}
              <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 20 }}>
                <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 16 }}>Project Overview</h3>
                <div className="row g-3 mb-4">
                  {[
                    { icon: FiHome, label: 'Configuration', value: project.bhkTypes?.join(', ') },
                    { icon: FiMaximize2, label: 'Area', value: project.area },
                    { icon: FiCalendar, label: 'Possession', value: project.possessionDate },
                    { icon: FiMapPin, label: 'RERA No.', value: project.reraNumber || 'Registered' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="col-6 col-md-3">
                      <div style={{ textAlign: 'center', padding: '16px 12px', background: '#f8f9fa', borderRadius: 12 }}>
                        <Icon style={{ color: '#D4AF37', marginBottom: 8 }} size={22} />
                        <div style={{ fontSize: '0.75rem', color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0B132B', marginTop: 4 }}>{value || 'N/A'}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ lineHeight: 1.8, color: '#555' }}>{project.description}</p>
                {project.highlights?.length > 0 && (
                  <div className="mt-3">
                    <h6 style={{ fontWeight: 700, marginBottom: 12 }}>Key Highlights</h6>
                    <div className="row g-2">
                      {project.highlights.map(h => (
                        <div key={h} className="col-6 d-flex align-items-center gap-2" style={{ fontSize: '0.88rem' }}>
                          <FiCheck style={{ color: '#28a745', flexShrink: 0 }} /> {h}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Configuration Table */}
              {project.configuration?.length > 0 && (
                <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 20 }}>
                  <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Unit Configuration</h3>
                  <div className="table-responsive">
                    <table className="table" style={{ borderRadius: 12, overflow: 'hidden' }}>
                      <thead style={{ background: '#0B132B', color: 'white' }}>
                        <tr><th style={{ padding: '14px 20px', fontWeight: 600 }}>Type</th><th style={{ padding: '14px 20px' }}>Area</th><th style={{ padding: '14px 20px' }}>Price</th></tr>
                      </thead>
                      <tbody>
                        {project.configuration.map((c, i) => (
                          <tr key={i} style={{ background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                            <td style={{ padding: '14px 20px', fontWeight: 600 }}>{c.bhk}</td>
                            <td style={{ padding: '14px 20px' }}>{c.area}</td>
                            <td style={{ padding: '14px 20px', color: '#D4AF37', fontWeight: 700 }}>{c.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Amenities */}
              {project.amenities?.length > 0 && (
                <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 20 }}>
                  <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Amenities & Features</h3>
                  <div className="row g-3">
                    {project.amenities.map(amenity => (
                      <div key={amenity} className="col-6 col-md-4 col-lg-3">
                        <div className="amenity-item">
                          <div className="amenity-icon">{amenityIcons[amenity] || '✨'}</div>
                          <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{amenity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nearby */}
              {project.nearbyLandmarks?.length > 0 && (
                <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 20 }}>
                  <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Nearby Landmarks</h3>
                  <div className="row g-3">
                    {project.nearbyLandmarks.map((lm, i) => (
                      <div key={i} className="col-md-4">
                        <div style={{ padding: '12px 16px', background: '#f8f9fa', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lm.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#6c757d', textTransform: 'capitalize' }}>{lm.type}</div>
                          </div>
                          <span style={{ background: '#D4AF37', color: '#0B132B', padding: '4px 10px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 700 }}>{lm.distance}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              {/* Site Visit Form */}
              <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 20, position: 'sticky', top: 90 }}>
                <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 4 }}>Book Site Visit</h4>
                <p style={{ fontSize: '0.85rem', color: '#6c757d', marginBottom: 20 }}>Schedule your visit today</p>
                <button onClick={() => setShowModal(true)} className="btn-primary-gold w-100" style={{ textAlign: 'center', display: 'block', marginBottom: 12 }}>
                  Book Site Visit
                </button>

                <hr style={{ borderColor: '#f0f0f0' }} />

                <h6 style={{ fontWeight: 700, marginBottom: 12 }}>Request Callback</h6>
                {cbSuccess ? (
                  <div className="text-center py-3">
                    <div>✅</div>
                    <p style={{ fontSize: '0.85rem', color: '#28a745', marginTop: 8 }}>We'll call you shortly!</p>
                  </div>
                ) : (
                  <form onSubmit={submitCallback} className="luxury-form">
                    <div className="mb-3">
                      <input className="form-control" placeholder="Your Name" value={callbackForm.name}
                        onChange={e => setCallbackForm({ ...callbackForm, name: e.target.value })} required />
                    </div>
                    <div className="mb-3">
                      <input className="form-control" placeholder="Mobile Number" type="tel" value={callbackForm.phone}
                        onChange={e => setCallbackForm({ ...callbackForm, phone: e.target.value })} required />
                    </div>
                    <div className="mb-3">
                      <textarea className="form-control" placeholder="Message (optional)" rows={2} value={callbackForm.message}
                        onChange={e => setCallbackForm({ ...callbackForm, message: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-outline-gold w-100" style={{ textAlign: 'center', display: 'block' }}>
                      Request Callback
                    </button>
                  </form>
                )}

                {project.brochureUrl && (
                  <>
                    <hr />
                    <a href={project.brochureUrl} download className="btn-outline-gold w-100 d-flex align-items-center justify-content-center gap-2" style={{ marginTop: 8 }}>
                      <FiDownload /> Download Brochure
                    </a>
                  </>
                )}

                <div className="mt-3 p-3 rounded-3" style={{ background: '#f8f9fa' }}>
                  <div style={{ fontSize: '0.8rem', color: '#6c757d', marginBottom: 8 }}>RERA Registration</div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#0B132B' }}>{project.reraNumber || 'RERA Registered'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="mt-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B' }}>Related Projects</h3>
                <Link to={`/projects?city=${project.city}`} style={{ color: '#D4AF37', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
                  View All in {project.city} <FiArrowRight />
                </Link>
              </div>
              <div className="row g-4">
                {related.map(p => (
                  <div key={p._id} className="col-md-6 col-lg-3">
                    <ProjectCard project={p} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ProjectDetail

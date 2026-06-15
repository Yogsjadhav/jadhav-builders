import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch, FiFilter, FiGrid, FiList, FiX } from 'react-icons/fi'
import ProjectCard from '../components/common/ProjectCard'
import SiteVisitModal from '../components/common/SiteVisitModal'
import { projectService } from '../services/projectService'

const CITIES = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Delhi', 'Noida', 'Gurugram', 'Ahmedabad', 'Chennai', 'Nashik']
const STATUSES = ['Ready To Move', 'Under Construction', 'New Launch', 'Upcoming']
const BHK_TYPES = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa', 'Penthouse']

// Fallback data when API fails
const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'Aranya Residences',
    slug: 'aranya-residences',
    shortDescription: 'Luxury gated community amidst lush greenery in Pune.',
    location: 'Baner, Pune',
    city: 'Pune',
    price: '₹1.2 Cr - ₹2.8 Cr',
    priceMin: 12000000,
    priceMax: 28000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'],
    area: '1,100 - 2,800 sq ft',
    status: 'Ready To Move',
    possessionDate: 'Ready to Move',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '2',
    title: 'Serene Heights',
    slug: 'serene-heights',
    shortDescription: 'Luxury towers with breathtaking sea views in Mumbai.',
    location: 'Worli, Mumbai',
    city: 'Mumbai',
    price: '₹3.5 Cr - ₹12 Cr',
    priceMin: 35000000,
    priceMax: 120000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'],
    area: '1,400 - 5,200 sq ft',
    status: 'Under Construction',
    possessionDate: 'Dec 2026',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '3',
    title: 'Grand Palms',
    slug: 'grand-palms',
    shortDescription: 'Resort-style township with 50+ amenities in Hyderabad.',
    location: 'Gachibowli, Hyderabad',
    city: 'Hyderabad',
    price: '₹85 L - ₹1.9 Cr',
    priceMin: 8500000,
    priceMax: 19000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'],
    area: '1,050 - 2,400 sq ft',
    status: 'New Launch',
    possessionDate: 'Mar 2027',
    heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '4',
    title: 'Emerald Bay',
    slug: 'emerald-bay',
    shortDescription: 'Waterfront villas and apartments with lake views in Bengaluru.',
    location: 'Sarjapur Road, Bengaluru',
    city: 'Bengaluru',
    price: '₹1.5 Cr - ₹4.2 Cr',
    priceMin: 15000000,
    priceMax: 42000000,
    bhkTypes: ['3 BHK', '4 BHK', 'Villa'],
    area: '1,800 - 4,500 sq ft',
    status: 'Under Construction',
    possessionDate: 'Jun 2027',
    heroImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '5',
    title: 'Skyline One',
    slug: 'skyline-one',
    shortDescription: "Delhi's tallest luxury residential tower with panoramic city views.",
    location: 'Aerocity, Delhi',
    city: 'Delhi',
    price: '₹2.8 Cr - ₹15 Cr',
    priceMin: 28000000,
    priceMax: 150000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'],
    area: '1,350 - 6,000 sq ft',
    status: 'New Launch',
    possessionDate: 'Dec 2027',
    heroImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '6',
    title: 'Maple Grove',
    slug: 'maple-grove',
    shortDescription: 'Family-friendly community with tree-lined avenues in Noida.',
    location: 'Sector 150, Noida',
    city: 'Noida',
    price: '₹75 L - ₹1.8 Cr',
    priceMin: 7500000,
    priceMax: 18000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'],
    area: '950 - 2,200 sq ft',
    status: 'Ready To Move',
    possessionDate: 'Ready to Move',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    _id: '7',
    title: 'Prestige Meadows',
    slug: 'prestige-meadows',
    shortDescription: 'Premium township on DMIC corridor in Gurugram.',
    location: 'Sector 84, Gurugram',
    city: 'Gurugram',
    price: '₹1.1 Cr - ₹3.5 Cr',
    priceMin: 11000000,
    priceMax: 35000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'],
    area: '1,100 - 3,000 sq ft',
    status: 'Under Construction',
    possessionDate: 'Sep 2026',
    heroImage: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    _id: '8',
    title: 'Palm Exotica',
    slug: 'palm-exotica',
    shortDescription: 'International-style luxury villas and apartments in Ahmedabad.',
    location: 'Prahlad Nagar, Ahmedabad',
    city: 'Ahmedabad',
    price: '₹90 L - ₹2.5 Cr',
    priceMin: 9000000,
    priceMax: 25000000,
    bhkTypes: ['2 BHK', '3 BHK', 'Villa'],
    area: '1,200 - 3,500 sq ft',
    status: 'Ready To Move',
    possessionDate: 'Ready to Move',
    heroImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    _id: '9',
    title: 'Royal Crest',
    slug: 'royal-crest',
    shortDescription: 'Super-luxury residences with Bay of Bengal views in Chennai.',
    location: 'Adyar, Chennai',
    city: 'Chennai',
    price: '₹2.2 Cr - ₹8 Cr',
    priceMin: 22000000,
    priceMax: 80000000,
    bhkTypes: ['3 BHK', '4 BHK', 'Penthouse'],
    area: '1,900 - 5,500 sq ft',
    status: 'Under Construction',
    possessionDate: 'Mar 2027',
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    _id: '10',
    title: 'Elite Towers',
    slug: 'elite-towers',
    shortDescription: 'Modern landmark apartments on prime Gangapur Road in Nashik.',
    location: 'Gangapur Road, Nashik',
    city: 'Nashik',
    price: '₹55 L - ₹1.2 Cr',
    priceMin: 5500000,
    priceMax: 12000000,
    bhkTypes: ['1 BHK', '2 BHK', '3 BHK'],
    area: '650 - 1,600 sq ft',
    status: 'New Launch',
    possessionDate: 'Jun 2027',
    heroImage: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    _id: '11',
    title: 'Urban Heights',
    slug: 'urban-heights',
    shortDescription: 'Smart tech-enabled homes for modern professionals in Pune.',
    location: 'Hinjewadi, Pune',
    city: 'Pune',
    price: '₹72 L - ₹1.6 Cr',
    priceMin: 7200000,
    priceMax: 16000000,
    bhkTypes: ['1 BHK', '2 BHK', '3 BHK'],
    area: '700 - 1,800 sq ft',
    status: 'Under Construction',
    possessionDate: 'Dec 2026',
    heroImage: 'https://images.unsplash.com/photo-1549517045-bc93de075e53?w=1200&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    _id: '12',
    title: 'Sky Mansion',
    slug: 'sky-mansion',
    shortDescription: 'Ultra-luxury boutique residences with private pools in Juhu.',
    location: 'Juhu, Mumbai',
    city: 'Mumbai',
    price: '₹8 Cr - ₹25 Cr',
    priceMin: 80000000,
    priceMax: 250000000,
    bhkTypes: ['4 BHK', 'Penthouse', 'Duplex'],
    area: '3,800 - 9,500 sq ft',
    status: 'New Launch',
    possessionDate: 'Mar 2028',
    heroImage: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&auto=format&fit=crop',
    isFeatured: true,
  },
]

const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    status: searchParams.get('status') || '',
    bhk: searchParams.get('bhk') || '',
    sort: '-createdAt',
    page: 1,
    limit: 12,
  })

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v })
      const { data } = await projectService.getAll(params)
      setProjects(data.projects || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch (err) {
      console.error('Failed to fetch projects:', err)
      // Use fallback data when API fails
      let filtered = [...FALLBACK_PROJECTS]
      
      // Apply filters
      if (filters.search) {
        const search = filters.search.toLowerCase()
        filtered = filtered.filter(p => 
          p.title.toLowerCase().includes(search) || 
          p.location.toLowerCase().includes(search) ||
          p.city.toLowerCase().includes(search)
        )
      }
      if (filters.city) {
        filtered = filtered.filter(p => p.city === filters.city)
      }
      if (filters.status) {
        filtered = filtered.filter(p => p.status === filters.status)
      }
      if (filters.bhk) {
        filtered = filtered.filter(p => p.bhkTypes.includes(filters.bhk))
      }
      
      // Apply sorting
      if (filters.sort === 'priceMin') {
        filtered.sort((a, b) => a.priceMin - b.priceMin)
      } else if (filters.sort === '-priceMax') {
        filtered.sort((a, b) => b.priceMax - a.priceMax)
      }
      
      setProjects(filtered)
      setTotal(filtered.length)
      setPages(Math.ceil(filtered.length / filters.limit))
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }))
    if (value) setSearchParams(prev => { prev.set(key, value); return prev })
    else setSearchParams(prev => { prev.delete(key); return prev })
  }

  const clearFilters = () => {
    setFilters({ search: '', city: '', status: '', bhk: '', sort: '-createdAt', page: 1, limit: 12 })
    setSearchParams({})
  }

  const activeFiltersCount = [filters.city, filters.status, filters.bhk, filters.search].filter(Boolean).length

  return (
    <>
      <SiteVisitModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Page Header */}
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Our Portfolio</span>
            <h1 className="section-title mt-2" style={{ color: 'white' }}>
              Explore All <span>Projects</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', marginTop: 12 }}>
              Discover {total}+ premium residences across 10 cities
            </p>
          </div>
        </div>
      </div>

      <div style={{ background: '#F8F9FA', minHeight: '80vh', padding: '40px 0' }}>
        <div className="container">
          {/* Search + Filter Bar */}
          <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 16 }}>
            <div className="card-body p-3 p-md-4">
              <div className="row g-3 align-items-center">
                <div className="col-md-4">
                  <div className="position-relative">
                    <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
                    <input
                      className="form-control"
                      style={{ paddingLeft: 40, borderRadius: 10, border: '2px solid #e9ecef' }}
                      placeholder="Search projects, cities..."
                      value={filters.search}
                      onChange={e => updateFilter('search', e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-2">
                  <select className="form-select" style={{ borderRadius: 10, border: '2px solid #e9ecef' }}
                    value={filters.city} onChange={e => updateFilter('city', e.target.value)}>
                    <option value="">All Cities</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-md-2">
                  <select className="form-select" style={{ borderRadius: 10, border: '2px solid #e9ecef' }}
                    value={filters.status} onChange={e => updateFilter('status', e.target.value)}>
                    <option value="">All Status</option>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-md-2">
                  <select className="form-select" style={{ borderRadius: 10, border: '2px solid #e9ecef' }}
                    value={filters.bhk} onChange={e => updateFilter('bhk', e.target.value)}>
                    <option value="">All BHK</option>
                    {BHK_TYPES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="col-md-2">
                  <select className="form-select" style={{ borderRadius: 10, border: '2px solid #e9ecef' }}
                    value={filters.sort} onChange={e => updateFilter('sort', e.target.value)}>
                    <option value="-createdAt">Newest First</option>
                    <option value="priceMin">Price: Low to High</option>
                    <option value="-priceMax">Price: High to Low</option>
                  </select>
                </div>
              </div>
              {activeFiltersCount > 0 && (
                <div className="mt-3 d-flex align-items-center gap-2">
                  <span style={{ fontSize: '0.85rem', color: '#6c757d' }}>Active filters:</span>
                  {filters.city && <span className="badge" style={{ background: '#D4AF37', color: '#0B132B' }}>{filters.city} <FiX onClick={() => updateFilter('city', '')} style={{ cursor: 'pointer' }} /></span>}
                  {filters.status && <span className="badge" style={{ background: '#D4AF37', color: '#0B132B' }}>{filters.status} <FiX onClick={() => updateFilter('status', '')} style={{ cursor: 'pointer' }} /></span>}
                  {filters.bhk && <span className="badge" style={{ background: '#D4AF37', color: '#0B132B' }}>{filters.bhk} <FiX onClick={() => updateFilter('bhk', '')} style={{ cursor: 'pointer' }} /></span>}
                  <button onClick={clearFilters} style={{ background: 'none', border: 'none', color: '#dc3545', fontSize: '0.82rem', cursor: 'pointer', textDecoration: 'underline' }}>Clear all</button>
                </div>
              )}
            </div>
          </div>

          {/* Results count */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div style={{ color: '#6c757d', fontSize: '0.9rem' }}>
              Showing <strong>{projects.length}</strong> of <strong>{total}</strong> properties
            </div>
            <button onClick={() => setShowModal(true)} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '10px 22px' }}>
              Book Site Visit
            </button>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="row g-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="col-xl-3 col-lg-4 col-md-6">
                  <div className="skeleton" style={{ height: 360, borderRadius: 16 }} />
                </div>
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-5">
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🏗️</div>
              <h4 style={{ color: '#0B132B' }}>No projects found</h4>
              <p style={{ color: '#6c757d' }}>Try adjusting your search filters</p>
              <button onClick={clearFilters} className="btn-outline-gold mt-3">Clear Filters</button>
            </div>
          ) : (
            <div className="row g-4">
              {projects.map((project, i) => (
                <div key={project._id} className="col-xl-3 col-lg-4 col-md-6">
                  <ProjectCard project={project} delay={i % 4} />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-5">
              {[...Array(pages)].map((_, i) => (
                <button key={i}
                  onClick={() => setFilters(prev => ({ ...prev, page: i + 1 }))}
                  style={{ width: 40, height: 40, borderRadius: '50%', border: filters.page === i + 1 ? 'none' : '2px solid #dee2e6', background: filters.page === i + 1 ? '#D4AF37' : 'white', color: filters.page === i + 1 ? '#0B132B' : '#6c757d', fontWeight: 600, cursor: 'pointer' }}>
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Projects

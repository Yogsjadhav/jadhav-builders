import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch, FiClock, FiEye, FiArrowRight } from 'react-icons/fi'
import { blogService } from '../services/projectService'
import { formatDate } from '../utils/helpers'

const CATEGORIES = ['All', 'Buying Guide', 'Investment Tips', 'Property News', 'Interior Design', 'Market Trends', 'Legal Guide']

const FALLBACK_BLOGS = [
  { _id: 'b1', title: '5 Tips for First-Time Home Buyers in 2026', category: 'Buying Guide', excerpt: 'Buying your first home is one of the most significant financial decisions of your life. Here are 5 essential tips to help you navigate the process.', coverImage: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600', author: 'Jadhav Builders Team', readTime: 5, viewCount: 1240, slug: 'first-time-home-buyers-tips', createdAt: new Date().toISOString() },
  { _id: 'b2', title: 'Real Estate Investment: Why Pune is the Best Bet', category: 'Investment Tips', excerpt: 'Pune continues to be one of India\'s most lucrative real estate markets. Discover why investors are flocking to this city.', coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600', author: 'Jadhav Builders Team', readTime: 7, viewCount: 980, slug: 'pune-real-estate-investment', createdAt: new Date().toISOString() },
  { _id: 'b3', title: 'Understanding RERA: What Every Home Buyer Must Know', category: 'Legal Guide', excerpt: 'RERA has transformed the real estate sector in India. Here\'s everything you need to know about your rights as a buyer.', coverImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600', author: 'Jadhav Builders Team', readTime: 6, viewCount: 2100, slug: 'understanding-rera-guide', createdAt: new Date().toISOString() },
  { _id: 'b4', title: 'Top Interior Design Trends for Luxury Homes in 2026', category: 'Interior Design', excerpt: 'From biophilic design to smart home integration, discover the top interior design trends defining luxury living in 2026.', coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', author: 'Jadhav Builders Team', readTime: 4, viewCount: 756, slug: 'interior-design-trends-2026', createdAt: new Date().toISOString() },
  { _id: 'b5', title: 'Hyderabad Real Estate Market Report 2026', category: 'Property News', excerpt: 'Hyderabad\'s real estate market is booming. Here is a comprehensive report on property prices, demand, and future projections.', coverImage: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=600', author: 'Jadhav Builders Team', readTime: 8, viewCount: 1890, slug: 'hyderabad-market-report-2026', createdAt: new Date().toISOString() },
  { _id: 'b6', title: 'Home Loan Guide: Getting the Best Deal in 2026', category: 'Buying Guide', excerpt: 'With interest rates stabilising, now is a great time to apply for a home loan. Here\'s how to secure the best deal.', coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600', author: 'Jadhav Builders Team', readTime: 6, viewCount: 3200, slug: 'home-loan-guide-2026', createdAt: new Date().toISOString() },
]

const Blog = () => {
  const [blogs, setBlogs] = useState(FALLBACK_BLOGS)
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(FALLBACK_BLOGS.length)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)

  const fetchBlogs = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: 9 }
      if (search) params.search = search
      if (category) params.category = category
      const { data } = await blogService.getAll(params)
      if (data.blogs?.length) {
        setBlogs(data.blogs)
        setTotal(data.total || 0)
        setPages(data.pages || 1)
      }
    } catch { /* keep fallback */ }
    finally { setLoading(false) }
  }, [search, category, page])

  useEffect(() => { fetchBlogs() }, [fetchBlogs])

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 120, paddingBottom: 60 }}>
        <div className="container text-center">
          <span className="section-badge" style={{ background: 'rgba(212,175,55,0.2)' }}>Insights</span>
          <h1 className="section-title mt-2" style={{ color: 'white' }}>Real Estate <span>Blog</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>Expert insights, buying guides, and market trends.</p>
        </div>
      </div>

      <div style={{ background: '#F8F9FA', padding: '40px 0 80px' }}>
        <div className="container">
          {/* Search & Categories */}
          <div className="card border-0 shadow-sm mb-5 p-3 p-md-4" style={{ borderRadius: 16 }}>
            <div className="row g-3 align-items-center">
              <div className="col-md-5">
                <div className="position-relative">
                  <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
                  <input className="form-control" style={{ paddingLeft: 40, borderRadius: 10, border: '2px solid #e9ecef' }}
                    placeholder="Search articles..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
                </div>
              </div>
              <div className="col-md-7">
                <div className="d-flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => { setCategory(cat === 'All' ? '' : cat); setPage(1) }}
                      style={{ padding: '7px 16px', borderRadius: 50, border: '2px solid', borderColor: (category === cat || (!category && cat === 'All')) ? '#D4AF37' : '#dee2e6', background: (category === cat || (!category && cat === 'All')) ? '#D4AF37' : 'white', color: (category === cat || (!category && cat === 'All')) ? '#0B132B' : '#6c757d', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="row g-4">
              {[...Array(9)].map((_, i) => <div key={i} className="col-lg-4 col-md-6"><div className="skeleton" style={{ height: 320, borderRadius: 16 }} /></div>)}
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-5">
              <div style={{ fontSize: '3rem' }}>📝</div>
              <h4 className="mt-3">No articles found</h4>
              <p style={{ color: '#6c757d' }}>Try a different search or category</p>
            </div>
          ) : (
            <div className="row g-4">
              {blogs.map((blog, i) => (
                <div key={blog._id} className="col-lg-4 col-md-6">
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (i % 3) * 0.1 }} viewport={{ once: true }}>
                    <Link to={`/blog/${blog.slug || blog._id}`} style={{ textDecoration: 'none' }}>
                      <div className="luxury-card h-100">
                        <div style={{ height: 200, overflow: 'hidden' }}>
                          <img src={blog.coverImage || 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600'}
                            alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                        </div>
                        <div style={{ padding: '20px' }}>
                          <span style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', padding: '4px 12px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700 }}>
                            {blog.category}
                          </span>
                          <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', fontSize: '1.1rem', marginTop: 12, lineHeight: 1.4 }}>
                            {blog.title}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: '#6c757d', marginTop: 8, lineHeight: 1.6 }}>
                            {blog.excerpt?.slice(0, 120)}{blog.excerpt?.length > 120 ? '...' : ''}
                          </p>
                          <div className="d-flex justify-content-between align-items-center mt-3 pt-3" style={{ borderTop: '1px solid #f0f0f0' }}>
                            <div className="d-flex gap-3" style={{ fontSize: '0.75rem', color: '#6c757d' }}>
                              <span className="d-flex align-items-center gap-1"><FiClock size={12} /> {blog.readTime} min read</span>
                              <span className="d-flex align-items-center gap-1"><FiEye size={12} /> {blog.viewCount || 0}</span>
                            </div>
                            <span style={{ color: '#D4AF37', fontSize: '0.82rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                              Read <FiArrowRight size={12} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-5">
              {[...Array(pages)].map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  style={{ width: 40, height: 40, borderRadius: '50%', border: page === i + 1 ? 'none' : '2px solid #dee2e6', background: page === i + 1 ? '#D4AF37' : 'white', color: page === i + 1 ? '#0B132B' : '#6c757d', fontWeight: 600, cursor: 'pointer' }}>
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

export default Blog

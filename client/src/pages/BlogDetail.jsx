import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiClock, FiEye, FiArrowLeft, FiSend } from 'react-icons/fi'
import { blogService } from '../services/projectService'
import { formatDate } from '../utils/helpers'

const BlogDetail = () => {
  const { slug } = useParams()
  const [blog, setBlog] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState({ name: '', email: '', comment: '' })
  const [comSuccess, setComSuccess] = useState(false)

  useEffect(() => {
    setLoading(true)
    blogService.getById(slug)
      .then(({ data }) => { setBlog(data.blog); setRelated(data.related || []) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  const submitComment = async (e) => {
    e.preventDefault()
    try {
      await blogService.addComment(blog._id, comment)
      setComSuccess(true)
      setComment({ name: '', email: '', comment: '' })
    } catch { alert('Error submitting comment') }
  }

  if (loading) return <div className="container" style={{ paddingTop: 120, minHeight: '60vh' }}><div className="skeleton" style={{ height: 500, borderRadius: 20 }} /></div>
  if (!blog) return <div className="container text-center" style={{ paddingTop: 140 }}><h3>Article not found</h3><Link to="/blog">Back to Blog</Link></div>

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', paddingTop: 100, paddingBottom: 0 }}>
        <div className="container">
          <div style={{ padding: '40px 0 0' }}>
            <Link to="/blog" style={{ color: '#D4AF37', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: '0.9rem' }}>
              <FiArrowLeft /> Back to Blog
            </Link>
            <span style={{ background: 'rgba(212,175,55,0.2)', color: '#D4AF37', padding: '5px 14px', borderRadius: 50, fontSize: '0.78rem', fontWeight: 700 }}>{blog.category}</span>
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'white', marginTop: 16, lineHeight: 1.2 }}>
              {blog.title}
            </h1>
            <div className="d-flex flex-wrap gap-3 align-items-center mt-3 pb-5" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
              <span>By {blog.author}</span>
              <span>·</span>
              <span className="d-flex align-items-center gap-1"><FiClock size={13} /> {blog.readTime} min read</span>
              <span>·</span>
              <span className="d-flex align-items-center gap-1"><FiEye size={13} /> {blog.viewCount} views</span>
              <span>·</span>
              <span>{formatDate(blog.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#F8F9FA', paddingBottom: 80 }}>
        <div className="container">
          <div className="row g-5" style={{ marginTop: 0 }}>
            <div className="col-lg-8">
              {blog.coverImage && (
                <div style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 32, marginTop: -30, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
                  <img src={blog.coverImage} alt={blog.title} style={{ width: '100%', maxHeight: 460, objectFit: 'cover' }} />
                </div>
              )}

              <div className="card border-0 shadow-sm p-4 p-md-5" style={{ borderRadius: 20 }}>
                <div style={{ fontSize: '1.05rem', lineHeight: 1.9, color: '#444' }}
                  dangerouslySetInnerHTML={{ __html: blog.content }} />

                {blog.tags?.length > 0 && (
                  <div className="mt-4 pt-4" style={{ borderTop: '1px solid #f0f0f0' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6c757d', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Tags</div>
                    <div className="d-flex flex-wrap gap-2">
                      {blog.tags.map(tag => <span key={tag} style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37', padding: '4px 14px', borderRadius: 50, fontSize: '0.8rem', fontWeight: 600 }}>#{tag}</span>)}
                    </div>
                  </div>
                )}
              </div>

              {/* Comments */}
              <div className="card border-0 shadow-sm p-4 p-md-5 mt-4" style={{ borderRadius: 20 }}>
                <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 24 }}>Leave a Comment</h4>
                {comSuccess ? (
                  <div className="text-center py-3">
                    <div style={{ fontSize: '2rem' }}>✅</div>
                    <p style={{ color: '#28a745', marginTop: 8 }}>Comment submitted for review!</p>
                  </div>
                ) : (
                  <form onSubmit={submitComment} className="luxury-form">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label>Your Name *</label>
                        <input className="form-control" value={comment.name} onChange={e => setComment({ ...comment, name: e.target.value })} required />
                      </div>
                      <div className="col-md-6">
                        <label>Email *</label>
                        <input className="form-control" type="email" value={comment.email} onChange={e => setComment({ ...comment, email: e.target.value })} required />
                      </div>
                      <div className="col-12">
                        <label>Comment *</label>
                        <textarea className="form-control" rows={4} value={comment.comment} onChange={e => setComment({ ...comment, comment: e.target.value })} required />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-primary-gold d-flex align-items-center gap-2">
                          <FiSend /> Post Comment
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm p-4" style={{ borderRadius: 20, position: 'sticky', top: 90 }}>
                <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Related Articles</h5>
                {related.map(r => (
                  <Link key={r._id} to={`/blog/${r.slug}`} style={{ textDecoration: 'none', display: 'block', marginBottom: 20 }}>
                    <div className="d-flex gap-3">
                      {r.coverImage && <img src={r.coverImage} alt={r.title} style={{ width: 70, height: 60, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />}
                      <div>
                        <div style={{ fontSize: '0.82rem', color: '#D4AF37', fontWeight: 600, marginBottom: 4 }}>{r.category}</div>
                        <div style={{ fontWeight: 600, color: '#0B132B', fontSize: '0.88rem', lineHeight: 1.4 }}>{r.title}</div>
                      </div>
                    </div>
                  </Link>
                ))}

                <div className="mt-4 p-4 rounded-3" style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', textAlign: 'center' }}>
                  <div style={{ color: '#D4AF37', fontFamily: 'Playfair Display', fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>Looking for a Property?</div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 16 }}>Our experts are ready to help you find your dream home.</p>
                  <Link to="/contact" className="btn-primary-gold" style={{ display: 'block', textAlign: 'center', fontSize: '0.85rem' }}>Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BlogDetail

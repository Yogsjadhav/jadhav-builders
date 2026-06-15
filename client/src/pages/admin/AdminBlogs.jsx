import { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch } from 'react-icons/fi'
import { blogService } from '../../services/projectService'
import { formatDate } from '../../utils/helpers'

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')

  const fetch = async () => {
    setLoading(true)
    try {
      const params = { limit: 20 }
      if (search) params.search = search
      const { data } = await blogService.getAll(params)
      setBlogs(data.blogs || [])
      setTotal(data.total || 0)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [search])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return
    await blogService.delete(id)
    fetch()
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 4 }}>Blog Management</h2>
          <p style={{ color: '#6c757d', fontSize: '0.9rem', marginBottom: 0 }}>Total: {total} posts</p>
        </div>
        <button className="btn-primary-gold d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
          <FiPlus /> New Post
        </button>
      </div>

      <div className="card border-0 shadow-sm mb-4 p-3" style={{ borderRadius: 16 }}>
        <div className="position-relative" style={{ maxWidth: 400 }}>
          <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
          <input className="form-control" style={{ paddingLeft: 38, borderRadius: 10 }} placeholder="Search blogs..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16, overflow: 'hidden' }}>
        <table className="table mb-0">
          <thead style={{ background: '#0B132B', color: 'white' }}>
            <tr>{['Cover', 'Title', 'Category', 'Author', 'Views', 'Published', 'Actions'].map(h => (
              <th key={h} style={{ padding: '14px 16px', fontWeight: 600, fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => <tr key={i}><td colSpan={7} style={{ padding: 12 }}><div className="skeleton" style={{ height: 32 }} /></td></tr>)
            ) : blogs.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-5" style={{ color: '#6c757d' }}>No blogs found</td></tr>
            ) : blogs.map((blog, i) => (
              <tr key={blog._id} style={{ background: i % 2 === 0 ? 'white' : '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '10px 16px' }}>
                  {blog.coverImage && <img src={blog.coverImage} alt="" style={{ width: 50, height: 40, borderRadius: 6, objectFit: 'cover' }} />}
                </td>
                <td style={{ padding: '10px 16px', fontWeight: 600, fontSize: '0.88rem', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{blog.title}</td>
                <td style={{ padding: '10px 16px' }}>
                  <span style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', padding: '3px 10px', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>{blog.category}</span>
                </td>
                <td style={{ padding: '10px 16px', fontSize: '0.82rem', color: '#6c757d', whiteSpace: 'nowrap' }}>{blog.author?.split(',')[0]}</td>
                <td style={{ padding: '10px 16px', fontSize: '0.85rem' }}>{blog.viewCount || 0}</td>
                <td style={{ padding: '10px 16px', fontSize: '0.8rem', color: '#6c757d', whiteSpace: 'nowrap' }}>{formatDate(blog.createdAt)}</td>
                <td style={{ padding: '10px 16px' }}>
                  <div className="d-flex gap-2">
                    <button style={{ background: '#e3f2fd', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#1976d2' }}><FiEye size={14} /></button>
                    <button style={{ background: 'rgba(212,175,55,0.15)', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#D4AF37' }}><FiEdit size={14} /></button>
                    <button onClick={() => handleDelete(blog._id)} style={{ background: '#fce4ec', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#c62828' }}><FiTrash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminBlogs

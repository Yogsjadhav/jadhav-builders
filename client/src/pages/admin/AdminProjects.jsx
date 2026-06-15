import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch, FiStar } from 'react-icons/fi'
import { projectService } from '../../services/projectService'
import { getStatusClass } from '../../utils/helpers'

const AdminProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const navigate = useNavigate()

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const params = { page, limit: 15 }
      if (search) params.search = search
      const { data } = await projectService.getAll(params)
      setProjects(data.projects || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProjects() }, [search, page])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return
    await projectService.delete(id)
    fetchProjects()
  }

  const toggleFeatured = async (id, current) => {
    await projectService.update(id, { isFeatured: !current })
    fetchProjects()
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 4 }}>Projects</h2>
          <p style={{ color: '#6c757d', fontSize: '0.9rem', marginBottom: 0 }}>Total: {total} projects</p>
        </div>
        <Link to="/admin/projects/new" className="btn-primary-gold d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
          <FiPlus /> Add Project
        </Link>
      </div>

      <div className="card border-0 shadow-sm mb-4 p-3" style={{ borderRadius: 16 }}>
        <div className="position-relative" style={{ maxWidth: 400 }}>
          <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
          <input className="form-control" style={{ paddingLeft: 38, borderRadius: 10 }} placeholder="Search projects..."
            value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
        </div>
      </div>

      <div className="row g-4">
        {loading ? (
          [...Array(6)].map((_, i) => <div key={i} className="col-lg-4 col-md-6"><div className="skeleton" style={{ height: 200, borderRadius: 16 }} /></div>)
        ) : projects.length === 0 ? (
          <div className="col-12 text-center py-5"><p style={{ color: '#6c757d' }}>No projects found</p></div>
        ) : projects.map(project => (
          <div key={project._id} className="col-xl-4 col-lg-6">
            <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
              <div style={{ position: 'relative', height: 160 }}>
                <img src={project.heroImage || project.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400'}
                  alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span className={`status-badge ${getStatusClass(project.status)}`}>{project.status}</span>
                <button onClick={() => toggleFeatured(project._id, project.isFeatured)}
                  style={{ position: 'absolute', top: 10, right: 10, background: project.isFeatured ? '#D4AF37' : 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiStar size={14} style={{ color: project.isFeatured ? '#0B132B' : '#6c757d' }} />
                </button>
              </div>
              <div style={{ padding: '16px 18px' }}>
                <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 2 }}>{project.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#6c757d', marginBottom: 6 }}>{project.city} · {project.bhkTypes?.join(', ')}</div>
                <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.95rem', marginBottom: 12 }}>{project.price}</div>
                <div className="d-flex gap-2">
                  <Link to={`/projects/${project.slug}`} target="_blank"
                    style={{ flex: 1, textAlign: 'center', background: '#e3f2fd', color: '#1976d2', border: 'none', borderRadius: 8, padding: '7px', fontSize: '0.82rem', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <FiEye size={13} /> View
                  </Link>
                  <button style={{ flex: 1, background: 'rgba(212,175,55,0.15)', color: '#D4AF37', border: 'none', borderRadius: 8, padding: '7px', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    onClick={() => navigate(`/admin/projects/edit/${project._id}`)}>
                    <FiEdit size={13} /> Edit
                  </button>
                  <button onClick={() => handleDelete(project._id)}
                    style={{ flex: 1, background: '#fce4ec', color: '#c62828', border: 'none', borderRadius: 8, padding: '7px', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <FiTrash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="d-flex justify-content-center gap-2 mt-4">
          {[...Array(pages)].map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}
              style={{ width: 36, height: 36, borderRadius: '50%', border: page === i + 1 ? 'none' : '2px solid #dee2e6', background: page === i + 1 ? '#D4AF37' : 'white', color: page === i + 1 ? '#0B132B' : '#6c757d', fontWeight: 600, cursor: 'pointer' }}>
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminProjects

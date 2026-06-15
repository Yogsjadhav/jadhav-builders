import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiDownload, FiTrash2, FiEye, FiEdit, FiX } from 'react-icons/fi'
import { leadService } from '../../services/projectService'
import { formatDate } from '../../utils/helpers'

const statusColors = { new: '#007bff', contacted: '#fd7e14', qualified: '#17a2b8', converted: '#28a745', lost: '#dc3545' }

const AdminLeads = ({ source }) => {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: 15 }
      if (search) params.search = search
      if (status) params.status = status
      if (source) params.source = source
      const { data } = await leadService.getAll(params)
      setLeads(data.leads || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [search, status, page, source])

  useEffect(() => { fetchLeads() }, [fetchLeads])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return
    await leadService.delete(id)
    fetchLeads()
  }

  const handleStatusUpdate = async (id, newStatus) => {
    await leadService.update(id, { status: newStatus })
    fetchLeads()
  }

  const handleExport = async () => {
    const { data } = await leadService.export()
    const url = window.URL.createObjectURL(new Blob([data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'leads.csv')
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 4 }}>
            {source === 'site_visit' ? 'Site Visits' : 'Leads Management'}
          </h2>
          <p style={{ color: '#6c757d', fontSize: '0.9rem', marginBottom: 0 }}>Total: {total} entries</p>
        </div>
        <button onClick={handleExport} className="btn-outline-gold d-flex align-items-center gap-2">
          <FiDownload size={16} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4 p-3" style={{ borderRadius: 16 }}>
        <div className="row g-3">
          <div className="col-md-5">
            <div className="position-relative">
              <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
              <input className="form-control" style={{ paddingLeft: 38, borderRadius: 10 }} placeholder="Search by name, email, phone..."
                value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
            </div>
          </div>
          <div className="col-md-3">
            <select className="form-select" style={{ borderRadius: 10 }} value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}>
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm" style={{ borderRadius: 16, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table mb-0">
            <thead style={{ background: '#0B132B', color: 'white' }}>
              <tr>
                {['Name', 'Phone', 'Email', 'Project', 'City', 'Source', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', fontWeight: 600, whiteSpace: 'nowrap', fontSize: '0.82rem' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}><td colSpan={9} style={{ padding: 12 }}><div className="skeleton" style={{ height: 32, borderRadius: 6 }} /></td></tr>
                ))
              ) : leads.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-5" style={{ color: '#6c757d' }}>No leads found</td></tr>
              ) : leads.map((lead, i) => (
                <tr key={lead._id} style={{ background: i % 2 === 0 ? 'white' : '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: '0.88rem', whiteSpace: 'nowrap' }}>
                    {!lead.isRead && <span style={{ width: 8, height: 8, background: '#007bff', borderRadius: '50%', display: 'inline-block', marginRight: 6 }} />}
                    {lead.name}
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '0.85rem' }}>{lead.phone}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.82rem', color: '#6c757d', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.email}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.82rem', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.projectName || lead.projectId?.title || '-'}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.82rem' }}>{lead.city || '-'}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ background: '#e9ecef', color: '#6c757d', padding: '3px 10px', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>
                      {lead.source?.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <select
                      value={lead.status}
                      onChange={e => handleStatusUpdate(lead._id, e.target.value)}
                      style={{ border: 'none', background: statusColors[lead.status] + '20', color: statusColors[lead.status], borderRadius: 50, padding: '3px 10px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', textTransform: 'capitalize' }}>
                      {['new', 'contacted', 'qualified', 'converted', 'lost'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: '#6c757d', whiteSpace: 'nowrap' }}>{formatDate(lead.createdAt)}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div className="d-flex gap-2">
                      <button onClick={() => setSelected(lead)} style={{ background: '#e3f2fd', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#1976d2' }}><FiEye size={14} /></button>
                      <button onClick={() => handleDelete(lead._id)} style={{ background: '#fce4ec', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#c62828' }}><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {pages > 1 && (
        <div className="d-flex justify-content-center gap-2 mt-4">
          {[...Array(pages)].map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}
              style={{ width: 36, height: 36, borderRadius: '50%', border: page === i + 1 ? 'none' : '2px solid #dee2e6', background: page === i + 1 ? '#D4AF37' : 'white', color: page === i + 1 ? '#0B132B' : '#6c757d', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Lead Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setSelected(null)} />
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}
            style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 500, position: 'relative', padding: 32 }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 0 }}>Lead Details</h4>
              <button onClick={() => setSelected(null)} style={{ background: '#f8f9fa', border: 'none', borderRadius: '50%', width: 34, height: 34, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiX size={16} /></button>
            </div>
            <div className="d-flex flex-column gap-3">
              {[
                ['Name', selected.name], ['Phone', selected.phone], ['Email', selected.email],
                ['Project', selected.projectName || '-'], ['City', selected.city || '-'],
                ['Message', selected.message || '-'], ['Source', selected.source?.replace(/_/g, ' ')],
                ['Status', selected.status], ['Submitted', formatDate(selected.createdAt)],
              ].map(([label, value]) => (
                <div key={label} className="d-flex gap-3" style={{ paddingBottom: 8, borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ minWidth: 100, fontWeight: 600, fontSize: '0.85rem', color: '#6c757d' }}>{label}</div>
                  <div style={{ fontSize: '0.9rem', textTransform: label === 'Source' || label === 'Status' ? 'capitalize' : 'none' }}>{value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default AdminLeads

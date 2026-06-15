import { useState, useEffect } from 'react'
import { FiPlus, FiTrash2, FiEdit } from 'react-icons/fi'
import { teamService } from '../../services/projectService'

const AdminTeam = () => {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    teamService.getAll()
      .then(({ data }) => setTeam(data.team || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B' }}>Team Management</h2>
        <button className="btn-primary-gold d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
          <FiPlus /> Add Member
        </button>
      </div>
      <div className="row g-4">
        {loading ? (
          [...Array(6)].map((_, i) => <div key={i} className="col-lg-3 col-md-4"><div className="skeleton" style={{ height: 200, borderRadius: 16 }} /></div>)
        ) : team.map(member => (
          <div key={member._id} className="col-lg-3 col-md-4 col-6">
            <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', textAlign: 'center' }}>
              <div style={{ height: 150, overflow: 'hidden' }}>
                <img src={member.avatar} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '14px 12px' }}>
                <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '0.95rem', color: '#0B132B' }}>{member.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#D4AF37', marginTop: 2 }}>{member.designation}</div>
                <div className="d-flex gap-2 mt-3">
                  <button style={{ flex: 1, background: 'rgba(212,175,55,0.1)', border: 'none', borderRadius: 8, padding: '7px', cursor: 'pointer', color: '#D4AF37' }}><FiEdit size={14} /></button>
                  <button style={{ flex: 1, background: '#fce4ec', border: 'none', borderRadius: 8, padding: '7px', cursor: 'pointer', color: '#c62828' }}><FiTrash2 size={14} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminTeam

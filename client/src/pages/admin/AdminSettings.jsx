import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'
import { FiSave, FiLock } from 'react-icons/fi'

const AdminSettings = () => {
  const { user, setUser } = useAuth()
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [profileMsg, setProfileMsg] = useState('')
  const [passMsg, setPassMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const saveProfile = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.put('/auth/update-profile', profile)
      setUser(data.user)
      setProfileMsg('Profile updated successfully!')
    } catch (err) { setProfileMsg(err.response?.data?.message || 'Error updating profile') }
    finally { setLoading(false) }
  }

  const changePassword = async (e) => {
    e.preventDefault()
    if (passwords.newPassword !== passwords.confirmPassword) { setPassMsg('Passwords do not match'); return }
    setLoading(true)
    try {
      await api.put('/auth/change-password', { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword })
      setPassMsg('Password changed successfully!')
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) { setPassMsg(err.response?.data?.message || 'Error changing password') }
    finally { setLoading(false) }
  }

  return (
    <div>
      <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 24 }}>Settings</h2>
      <div className="row g-4">
        <div className="col-lg-6">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Profile Settings</h5>
            {profileMsg && <div style={{ background: profileMsg.includes('success') ? '#e8f5e9' : '#fce4ec', color: profileMsg.includes('success') ? '#2e7d32' : '#c62828', padding: '10px 16px', borderRadius: 10, marginBottom: 16, fontSize: '0.88rem' }}>{profileMsg}</div>}
            <form onSubmit={saveProfile} className="luxury-form">
              <div className="mb-3">
                <label>Full Name</label>
                <input className="form-control" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="mb-3">
                <label>Email (cannot change)</label>
                <input className="form-control" value={user?.email || ''} disabled style={{ background: '#f8f9fa' }} />
              </div>
              <div className="mb-3">
                <label>Phone</label>
                <input className="form-control" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              <div className="mb-3">
                <label>Role</label>
                <input className="form-control" value={user?.role || ''} disabled style={{ background: '#f8f9fa', textTransform: 'capitalize' }} />
              </div>
              <button type="submit" className="btn-primary-gold d-flex align-items-center gap-2" disabled={loading}>
                <FiSave size={14} /> Save Changes
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-6">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Change Password</h5>
            {passMsg && <div style={{ background: passMsg.includes('success') ? '#e8f5e9' : '#fce4ec', color: passMsg.includes('success') ? '#2e7d32' : '#c62828', padding: '10px 16px', borderRadius: 10, marginBottom: 16, fontSize: '0.88rem' }}>{passMsg}</div>}
            <form onSubmit={changePassword} className="luxury-form">
              <div className="mb-3">
                <label>Current Password</label>
                <input className="form-control" type="password" value={passwords.currentPassword} onChange={e => setPasswords({ ...passwords, currentPassword: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label>New Password</label>
                <input className="form-control" type="password" value={passwords.newPassword} onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })} required minLength={6} />
              </div>
              <div className="mb-3">
                <label>Confirm New Password</label>
                <input className="form-control" type="password" value={passwords.confirmPassword} onChange={e => setPasswords({ ...passwords, confirmPassword: e.target.value })} required />
              </div>
              <button type="submit" className="btn-outline-gold d-flex align-items-center gap-2" disabled={loading}>
                <FiLock size={14} /> Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings

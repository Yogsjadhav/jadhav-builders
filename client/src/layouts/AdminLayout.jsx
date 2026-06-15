import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import {
  FiGrid, FiHome, FiUsers, FiFileText, FiStar, FiMail,
  FiCalendar, FiBriefcase, FiSettings, FiLogOut, FiMenu, FiX, FiBarChart2
} from 'react-icons/fi'

const navItems = [
  { path: '/admin/dashboard', icon: FiGrid, label: 'Dashboard' },
  { path: '/admin/projects', icon: FiHome, label: 'Projects' },
  { path: '/admin/leads', icon: FiMail, label: 'Leads' },
  { path: '/admin/site-visits', icon: FiCalendar, label: 'Site Visits' },
  { path: '/admin/blogs', icon: FiFileText, label: 'Blogs' },
  { path: '/admin/testimonials', icon: FiStar, label: 'Testimonials' },
  { path: '/admin/team', icon: FiUsers, label: 'Team' },
  { path: '/admin/careers', icon: FiBriefcase, label: 'Careers' },
  { path: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
  { path: '/admin/settings', icon: FiSettings, label: 'Settings' },
]

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="d-md-none"
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{ zIndex: 100 }}
      >
        <div className="p-4 border-bottom border-secondary border-opacity-25">
          <div style={{ fontFamily: 'Playfair Display', fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>
            Jadhav <span style={{ color: '#D4AF37' }}>Builders</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Admin Panel</div>
        </div>

        <nav className="py-3">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink key={path} to={path} className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <Icon className="nav-icon" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-3 border-top border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-3 px-2 py-3">
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#D4AF37', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 700, color: '#0B132B' }}>
              {user?.name?.[0] || 'A'}
            </div>
            <div>
              <div style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600 }}>{user?.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'capitalize' }}>{user?.role}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="admin-nav-item w-100 border-0 text-start"
            style={{ cursor: 'pointer', background: 'none', color: 'rgba(255,80,80,0.8)' }}>
            <FiLogOut className="nav-icon" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main flex-grow-1">
        {/* Top bar */}
        <header style={{ background: 'white', padding: '16px 24px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <button className="d-md-none btn btn-light p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', fontSize: '1.1rem' }}>
            Admin Dashboard
          </div>
          <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>
            Welcome, {user?.name}
          </div>
        </header>

        <motion.div
          className="p-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  )
}

export default AdminLayout

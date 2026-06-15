import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome, FiUsers, FiFileText, FiStar, FiTrendingUp, FiEye, FiCalendar } from 'react-icons/fi'
import { analyticsService } from '../../services/projectService'

const StatCard = ({ icon: Icon, label, value, color, link }) => (
  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
    <Link to={link || '#'} style={{ textDecoration: 'none' }}>
      <div style={{ background: 'white', borderRadius: 20, padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', borderLeft: `4px solid ${color}`, height: '100%' }}>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <div style={{ fontSize: '0.8rem', color: '#6c757d', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{label}</div>
            <div style={{ fontFamily: 'Playfair Display', fontSize: '2rem', fontWeight: 800, color: '#0B132B' }}>{value}</div>
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={22} style={{ color }} />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
)

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsService.getDashboard()
      .then(({ data }) => setStats(data.stats))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div>
      <div className="row g-4 mb-4">
        {[...Array(6)].map((_, i) => <div key={i} className="col-md-4 col-lg-2"><div className="skeleton" style={{ height: 100, borderRadius: 16 }} /></div>)}
      </div>
    </div>
  )

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 4 }}>Dashboard</h2>
          <p style={{ color: '#6c757d', fontSize: '0.9rem', marginBottom: 0 }}>Welcome back! Here's your overview.</p>
        </div>
        <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiHome} label="Total Projects" value={stats?.totalProjects || 0} color="#0B132B" link="/admin/projects" />
        </div>
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiUsers} label="Total Leads" value={stats?.totalLeads || 0} color="#D4AF37" link="/admin/leads" />
        </div>
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiCalendar} label="Today's Leads" value={stats?.todayLeads || 0} color="#28a745" link="/admin/leads" />
        </div>
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiTrendingUp} label="Monthly Leads" value={stats?.monthlyLeads || 0} color="#17a2b8" link="/admin/analytics" />
        </div>
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiFileText} label="Blog Posts" value={stats?.totalBlogs || 0} color="#6f42c1" link="/admin/blogs" />
        </div>
        <div className="col-6 col-md-4 col-xl-2">
          <StatCard icon={FiStar} label="Testimonials" value={stats?.totalTestimonials || 0} color="#fd7e14" link="/admin/testimonials" />
        </div>
      </div>

      <div className="row g-4">
        {/* City Leads */}
        <div className="col-lg-6">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', height: '100%' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Leads by City</h5>
            {stats?.leadsByCity?.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {stats.leadsByCity.map(({ _id: city, count }) => {
                  const max = stats.leadsByCity[0]?.count || 1
                  const pct = Math.round((count / max) * 100)
                  return (
                    <div key={city}>
                      <div className="d-flex justify-content-between mb-1">
                        <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{city || 'Unknown'}</span>
                        <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#D4AF37' }}>{count}</span>
                      </div>
                      <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #0B132B, #D4AF37)', borderRadius: 3, transition: 'width 1s ease' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : <p style={{ color: '#6c757d' }}>No city data available</p>}
          </div>
        </div>

        {/* Project Status */}
        <div className="col-lg-6">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', height: '100%' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Projects by Status</h5>
            {stats?.projectsByStatus?.length > 0 ? (
              <div className="row g-3">
                {stats.projectsByStatus.map(({ _id: status, count }) => {
                  const colors = { 'Ready To Move': '#28a745', 'Under Construction': '#fd7e14', 'New Launch': '#007bff', 'Upcoming': '#6c757d' }
                  return (
                    <div key={status} className="col-6">
                      <div style={{ textAlign: 'center', padding: '20px 12px', background: '#f8f9fa', borderRadius: 16 }}>
                        <div style={{ fontFamily: 'Playfair Display', fontSize: '2rem', fontWeight: 800, color: colors[status] || '#6c757d' }}>{count}</div>
                        <div style={{ fontSize: '0.78rem', color: '#6c757d', marginTop: 4 }}>{status}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : <p style={{ color: '#6c757d' }}>No project data available</p>}
          </div>
        </div>

        {/* Monthly Lead Trend */}
        <div className="col-12">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Monthly Lead Trend</h5>
            {stats?.leadsByMonth?.length > 0 ? (
              <div className="d-flex gap-3 align-items-end" style={{ height: 160, overflowX: 'auto', padding: '0 4px 8px' }}>
                {stats.leadsByMonth.map(({ _id: { year, month }, count }) => {
                  const max = Math.max(...stats.leadsByMonth.map(m => m.count))
                  const h = Math.max(20, (count / max) * 130)
                  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
                  return (
                    <div key={`${year}-${month}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 48 }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0B132B' }}>{count}</div>
                      <div style={{ width: 36, height: h, background: 'linear-gradient(to top, #0B132B, #D4AF37)', borderRadius: '6px 6px 0 0', transition: 'all 1s' }} title={count} />
                      <div style={{ fontSize: '0.72rem', color: '#6c757d' }}>{months[month - 1]}</div>
                    </div>
                  )
                })}
              </div>
            ) : <p style={{ color: '#6c757d' }}>No monthly data yet</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

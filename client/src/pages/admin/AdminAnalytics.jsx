import { useState, useEffect } from 'react'
import { analyticsService } from '../../services/projectService'

const AdminAnalytics = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsService.getDashboard()
      .then(({ data }) => setStats(data.stats))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div><div className="skeleton" style={{ height: 400, borderRadius: 16 }} /></div>

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  return (
    <div>
      <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 24 }}>Analytics & Reports</h2>

      <div className="row g-4">
        {/* Lead Trend */}
        <div className="col-lg-8">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 24 }}>Monthly Lead Acquisition</h5>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', height: 200 }}>
              {stats?.leadsByMonth?.map(({ _id: { month, year }, count }) => {
                const max = Math.max(...(stats?.leadsByMonth?.map(m => m.count) || [1]))
                const h = Math.max(20, (count / max) * 170)
                return (
                  <div key={`${year}-${month}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0B132B' }}>{count}</span>
                    <div style={{ width: '100%', height: h, background: 'linear-gradient(to top, #0B132B, #D4AF37)', borderRadius: '6px 6px 0 0' }} />
                    <span style={{ fontSize: '0.7rem', color: '#6c757d' }}>{months[month - 1]}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* City Distribution */}
        <div className="col-lg-4">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', height: '100%' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Top Cities</h5>
            {stats?.leadsByCity?.map(({ _id: city, count }, i) => {
              const max = stats.leadsByCity[0]?.count || 1
              return (
                <div key={city} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{city || 'Other'}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#D4AF37' }}>{count}</span>
                  </div>
                  <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3 }}>
                    <div style={{ height: '100%', width: `${(count / max) * 100}%`, background: `hsl(${i * 36}, 70%, 40%)`, borderRadius: 3 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Project by City */}
        <div className="col-lg-6">
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: '#0B132B', marginBottom: 20 }}>Projects by City</h5>
            <div className="row g-2">
              {stats?.projectsByCity?.map(({ _id: city, count }) => (
                <div key={city} className="col-6">
                  <div style={{ textAlign: 'center', padding: '14px 10px', background: '#f8f9fa', borderRadius: 12 }}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', fontWeight: 800, color: '#0B132B' }}>{count}</div>
                    <div style={{ fontSize: '0.78rem', color: '#6c757d', marginTop: 2 }}>{city}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="col-lg-6">
          <div style={{ background: 'linear-gradient(135deg, #0B132B, #1a2a5e)', borderRadius: 20, padding: 28, height: '100%' }}>
            <h5 style={{ fontFamily: 'Playfair Display', fontWeight: 700, color: 'white', marginBottom: 24 }}>Summary</h5>
            <div className="row g-3">
              {[
                { label: 'Total Projects', value: stats?.totalProjects || 0 },
                { label: 'Total Leads', value: stats?.totalLeads || 0 },
                { label: 'Today\'s Leads', value: stats?.todayLeads || 0 },
                { label: 'Monthly Leads', value: stats?.monthlyLeads || 0 },
                { label: 'Blog Posts', value: stats?.totalBlogs || 0 },
                { label: 'Testimonials', value: stats?.totalTestimonials || 0 },
              ].map(({ label, value }) => (
                <div key={label} className="col-6">
                  <div style={{ textAlign: 'center', padding: '16px', background: 'rgba(212,175,55,0.1)', borderRadius: 12, border: '1px solid rgba(212,175,55,0.2)' }}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 800, color: '#D4AF37' }}>{value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminAnalytics

import { Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import MainLayout from '../layouts/MainLayout'
import AdminLayout from '../layouts/AdminLayout'
import { useAuth } from '../context/AuthContext'
import PageLoader from '../components/common/PageLoader'

// Lazy-loaded pages
const Home = lazy(() => import('../pages/Home'))
const Projects = lazy(() => import('../pages/Projects'))
const ProjectDetail = lazy(() => import('../pages/ProjectDetail'))
const Cities = lazy(() => import('../pages/Cities'))
const About = lazy(() => import('../pages/About'))
const Contact = lazy(() => import('../pages/Contact'))
const Blog = lazy(() => import('../pages/Blog'))
const BlogDetail = lazy(() => import('../pages/BlogDetail'))
const Testimonials = lazy(() => import('../pages/Testimonials'))
const Careers = lazy(() => import('../pages/Careers'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))

// Admin Pages
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'))
const AdminProjects = lazy(() => import('../pages/admin/AdminProjects'))
const AdminProjectForm = lazy(() => import('../pages/admin/AdminProjectForm'))
const AdminLeads = lazy(() => import('../pages/admin/AdminLeads'))
const AdminBlogs = lazy(() => import('../pages/admin/AdminBlogs'))
const AdminTestimonials = lazy(() => import('../pages/admin/AdminTestimonials'))
const AdminTeam = lazy(() => import('../pages/admin/AdminTeam'))
const AdminAnalytics = lazy(() => import('../pages/admin/AdminAnalytics'))
const AdminSettings = lazy(() => import('../pages/admin/AdminSettings'))

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return <PageLoader />
  return user ? children : <Navigate to="/login" replace />
}

const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/cities" element={<Cities />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/careers" element={<Careers />} />
      </Route>

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="projects/new" element={<AdminProjectForm />} />
        <Route path="projects/edit/:id" element={<AdminProjectForm />} />
        <Route path="leads" element={<AdminLeads />} />
        <Route path="site-visits" element={<AdminLeads source="site_visit" />} />
        <Route path="blogs" element={<AdminBlogs />} />
        <Route path="testimonials" element={<AdminTestimonials />} />
        <Route path="team" element={<AdminTeam />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
)

export default AppRoutes

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMapPin, FiHome, FiMaximize2, FiArrowRight } from 'react-icons/fi'
import { getStatusClass } from '../../utils/helpers'

const ProjectCard = ({ project, delay = 0 }) => {
  const statusLabels = {
    'Ready To Move': 'Ready To Move',
    'Under Construction': 'Under Construction',
    'New Launch': 'New Launch',
    'Upcoming': 'Upcoming',
  }

  // Fallback placeholder image
  const defaultImage = 'https://via.placeholder.com/600x400/0B132B/D4AF37?text=Jadhav+Builders'
  const imageUrl = project.heroImage || project.images?.[0] || defaultImage

  const handleImageError = (e) => {
    e.target.src = defaultImage
  }

  return (
    <motion.div
      className="project-card h-100"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      viewport={{ once: true }}
    >
      <Link to={`/projects/${project.slug || project._id}`} className="text-decoration-none">
        <div className="img-wrap">
          <img
            src={imageUrl}
            alt={project.title}
            loading="lazy"
            onError={handleImageError}
          />
          <span className={`status-badge ${getStatusClass(project.status)}`}>
            {statusLabels[project.status] || project.status}
          </span>
          {project.isFeatured && (
            <span style={{ position: 'absolute', top: 16, right: 16, background: '#D4AF37', color: '#0B132B', padding: '4px 10px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700, zIndex: 2 }}>
              FEATURED
            </span>
          )}
        </div>

        <div className="card-body">
          <div className="d-flex align-items-center gap-1 project-city mb-1">
            <FiMapPin size={11} />
            {project.city} · {project.location?.split(',')[0]}
          </div>
          <div className="project-title">{project.title}</div>
          <div className="project-price mt-1">{project.price}</div>

          <div className="project-meta">
            {project.bhkTypes?.length > 0 && (
              <span className="d-flex align-items-center gap-1">
                <FiHome size={13} />
                {project.bhkTypes.slice(0, 2).join(', ')}
              </span>
            )}
            {project.area && (
              <span className="d-flex align-items-center gap-1">
                <FiMaximize2 size={13} />
                {project.area?.split(' - ')[0]} sq ft+
              </span>
            )}
          </div>

          <div className="mt-3 d-flex align-items-center gap-1" style={{ color: '#D4AF37', fontSize: '0.85rem', fontWeight: 600 }}>
            View Details <FiArrowRight size={14} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProjectCard

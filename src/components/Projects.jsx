import { motion } from 'framer-motion'
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '../data/portfolioData'
import { FiGithub, FiExternalLink, FiMonitor, FiGlobe, FiCpu } from 'react-icons/fi'
import { GlassTag } from './LiquidGlass'
import ProjectThumbnail from './ProjectThumbnail'

const ALL_PROJECTS = [...FEATURED_PROJECTS, ...OTHER_PROJECTS]

const fadeUp = {
  hidden: { y: 48 },
  visible: (i = 0) => ({
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

function TypeBadge({ type }) {
  if (!type) return null
  const isDesktop = type === 'Desktop App'
  const isAI = type === 'AI Tool'
  return (
    <span className="tag tag--orange" style={{ fontSize: 10.5, padding: '4px 10px' }}>
      {isDesktop ? <FiMonitor size={11} /> : isAI ? <FiCpu size={11} /> : <FiGlobe size={11} />}
      {type}
    </span>
  )
}

function ProjectCard({ project, i }) {
  return (
    <motion.div
      initial="hidden" whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeUp} custom={i}
      style={{ height: '100%' }}
    >
      <article className="project-card">
        {/* Unified dark-orange thumbnail artwork */}
        <div className="project-media">
          <ProjectThumbnail project={project} />
          <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
            <TypeBadge type={project.type} />
          </div>
        </div>

        {/* Content */}
        <div className="project-body">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>

          {project.licenseNote && (
            <p
              style={{
                fontSize: 11.5,
                color: 'var(--color-primary-soft)',
                marginBottom: 12,
                lineHeight: 1.45,
              }}
            >
              {project.licenseNote}
            </p>
          )}

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
            {project.tech.map((t) => (
              <GlassTag key={t}>{t}</GlassTag>
            ))}
          </div>

          {/* Action buttons (only rendered when URL exists) */}
          {(project.github || project.demo) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {project.github && (
                <a
                  className="btn btn--sm btn--ghost"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={14} /> GitHub
                </a>
              )}
              {project.demo && (
                <a
                  className="btn btn--sm btn--primary"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="section-head"
        >
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            Featured <span className="text-orange">Projects</span>
          </h2>
        </motion.div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}
          className="projects-grid"
        >
          {ALL_PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RESUMES } from '../data/portfolioData'
import { TechIcon } from '../utils/icons'
import { HiDownload, HiExternalLink, HiX } from 'react-icons/hi'

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const prevBody = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevBody
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="profile-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="profile-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            style={{ width: 'min(880px, 100%)', maxHeight: '90svh', overflowY: 'auto', padding: '28px 26px' }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 22 }}>
              <div>
                <span className="section-label" style={{ marginBottom: 10 }}>
                  Resumes
                </span>
                <h2 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 700, marginTop: 10, marginBottom: 6 }}>
                  Choose a <span className="text-orange">Resume</span>
                </h2>
                <p style={{ fontSize: 13.5, color: 'var(--color-text-dim)' }}>
                  Select the role-specific version to preview or download.
                </p>
              </div>
              <button
                type="button"
                className="profile-modal-close"
                onClick={onClose}
                aria-label="Close resume selector"
                style={{ position: 'static', flexShrink: 0 }}
              >
                <HiX size={18} />
              </button>
            </div>

            {/* Grid of resumes in exact requested order */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: 14,
              }}
            >
              {RESUMES.map((resume, i) => (
                <div
                  key={resume.id}
                  className="card card--interactive"
                  style={{
                    padding: '18px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    borderColor: i === 0 ? 'rgba(255, 138, 0, 0.45)' : 'rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="icon-tile" style={{ width: 42, height: 42, fontSize: 18 }}>
                      <TechIcon name={resume.icon} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.25 }}>
                          {resume.title}
                        </h3>
                        {i === 0 && (
                          <span className="tag tag--orange" style={{ fontSize: 9.5, padding: '2px 7px' }}>
                            Primary
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: 12, color: 'var(--color-text-dim)', lineHeight: 1.5, flex: 1 }}>
                    {resume.subtitle}
                  </p>

                  <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                    <a
                      href={resume.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm btn--ghost"
                      style={{ flex: 1, minHeight: 38, padding: '8px 12px', fontSize: 12.5 }}
                    >
                      <HiExternalLink size={14} /> View
                    </a>
                    <a
                      href={resume.file}
                      download={resume.downloadName}
                      className="btn btn--sm btn--primary"
                      style={{ flex: 1, minHeight: 38, padding: '8px 12px', fontSize: 12.5 }}
                    >
                      <HiDownload size={14} /> Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

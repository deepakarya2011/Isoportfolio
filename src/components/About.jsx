import { motion } from 'framer-motion'
import { CAREER_ROLES, HIGHLIGHTS } from '../data/portfolioData'
import { TechIcon } from '../utils/icons'

const fadeUp = {
  hidden: { y: 44 },
  visible: (i = 0) => ({
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="section-head"
        >
          <span className="section-label">About</span>
          <h2 className="section-title">
            About <span className="text-orange">Me</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }} className="about-grid">
          {/* Left */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} custom={0}>
            <div className="card card--interactive card--top-accent" style={{ padding: '36px 32px' }}>
              <p style={{ fontSize: 'clamp(15px, 1.2vw, 17px)', lineHeight: 1.85, color: 'var(--color-text)', marginBottom: 20, textShadow: '0 1px 2px rgba(0,0,0,0.40), 0 0 8px rgba(0,0,0,0.25)' }}>
                I am Deepak Arya, a B.Tech graduate in Artificial Intelligence and Machine Learning from Ambalika Institute of Management and Technology with 6 months of freelance Full Stack Development experience.
              </p>
              <p style={{ fontSize: 'clamp(15px, 1.2vw, 17px)', lineHeight: 1.85, color: 'var(--color-text)', marginBottom: 20, textShadow: '0 1px 2px rgba(0,0,0,0.40), 0 0 8px rgba(0,0,0,0.25)' }}>
                I build modern web applications, backend systems, AI-powered applications, and developer tools using JavaScript, React, Node.js, Python, FastAPI, MongoDB, and LLM APIs.
              </p>
              <p style={{ fontSize: 'clamp(15px, 1.2vw, 17px)', lineHeight: 1.85, color: 'var(--color-text)', textShadow: '0 1px 2px rgba(0,0,0,0.40), 0 0 8px rgba(0,0,0,0.25)' }}>
                Interested in building practical software products with AI integration and contributing to reliable, scalable engineering teams.
              </p>
            </div>
          </motion.div>

          {/* Right — highlights */}
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}
            className="about-highlights-grid"
          >
            {HIGHLIGHTS.map((item, i) => (
              <motion.div key={item.title} variants={fadeUp} custom={i} style={{ height: '100%' }}>
                <div className="card card--interactive" style={{ padding: '20px 18px', height: '100%' }}>
                  <div className="icon-tile" style={{ width: 40, height: 40, borderRadius: 12, fontSize: 18, marginBottom: 12 }}>
                    <TechIcon name={item.icon} />
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: 600, fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}>
                    {item.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Career Roles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          style={{ marginTop: 32 }}
        >
          <div className="card" style={{ padding: '22px 24px' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--color-primary-soft)', marginBottom: 14 }}>
              Roles &amp; Positioning
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {CAREER_ROLES.map((role) => (
                <span key={role} className="tag">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .about-highlights-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .about-highlights-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

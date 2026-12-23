import { TechIcon } from '../utils/icons'

// Unified dark charcoal + warm orange thumbnail artwork for all project cards.
// Keeps every card crisp, fast, and visually consistent with the portfolio theme.

function MotifBackdrop({ variant }) {
  const stroke = 'rgba(255, 138, 0, 0.22)'
  const strokeSoft = 'rgba(255, 255, 255, 0.08)'
  const fillSoft = 'rgba(255, 138, 0, 0.08)'

  switch (variant) {
    case 'codaryai-ide':
      return (
        <g>
          <rect x="24" y="38" width="66" height="142" rx="8" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <rect x="100" y="38" width="276" height="94" rx="8" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <rect x="100" y="142" width="276" height="38" rx="8" fill={fillSoft} stroke={stroke} />
          <line x1="36" y1="58" x2="72" y2="58" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="36" y1="74" x2="64" y2="74" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="36" y1="90" x2="76" y2="90" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="118" y1="60" x2="210" y2="60" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="118" y1="78" x2="290" y2="78" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="132" y1="96" x2="248" y2="96" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="118" y1="114" x2="180" y2="114" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="118" y1="161" x2="205" y2="161" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'meetdoc-ai':
      return (
        <g>
          <rect x="28" y="42" width="166" height="104" rx="10" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <rect x="206" y="42" width="166" height="104" rx="10" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <circle cx="111" cy="94" r="22" fill={fillSoft} stroke={stroke} />
          <circle cx="289" cy="94" r="22" fill={fillSoft} stroke={stroke} />
          {[140, 154, 168, 182, 196, 210, 224, 238, 252, 266].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={170 - ((i % 3) * 6 + 6)}
              x2={x}
              y2={170 + ((i % 3) * 6 + 6)}
              stroke={i % 2 === 0 ? stroke : strokeSoft}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </g>
      )
    case 'motionaryai':
      return (
        <g>
          <rect x="52" y="38" width="296" height="88" rx="10" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <rect x="28" y="142" width="344" height="14" rx="7" fill="rgba(255,255,255,0.04)" />
          <rect x="56" y="142" width="140" height="14" rx="7" fill={fillSoft} stroke={stroke} />
          <rect x="28" y="166" width="344" height="14" rx="7" fill="rgba(255,255,255,0.04)" />
          <rect x="120" y="166" width="190" height="14" rx="7" fill={fillSoft} stroke={stroke} />
          <line x1="176" y1="134" x2="176" y2="188" stroke="#FF8A00" strokeOpacity="0.6" strokeWidth="2" />
        </g>
      )
    case 'datasentinel-ai':
      return (
        <g>
          <rect x="34" y="84" width="76" height="52" rx="10" fill={fillSoft} stroke={stroke} />
          <rect x="162" y="64" width="76" height="92" rx="10" fill="rgba(255,255,255,0.025)" stroke={stroke} />
          <rect x="290" y="84" width="76" height="52" rx="10" fill={fillSoft} stroke={stroke} />
          <line x1="110" y1="110" x2="162" y2="110" stroke={stroke} strokeWidth="2.5" strokeDasharray="5 5" />
          <line x1="238" y1="110" x2="290" y2="110" stroke={stroke} strokeWidth="2.5" strokeDasharray="5 5" />
          <circle cx="136" cy="110" r="4" fill="#FF8A00" fillOpacity="0.6" />
          <circle cx="264" cy="110" r="4" fill="#FF8A00" fillOpacity="0.6" />
        </g>
      )
    case 'sharedrop':
      return (
        <g>
          <rect x="64" y="48" width="272" height="124" rx="16" fill="rgba(255,255,255,0.02)" stroke={stroke} strokeDasharray="7 7" strokeWidth="2" />
          <circle cx="200" cy="110" r="48" fill={fillSoft} stroke={stroke} />
          <circle cx="200" cy="110" r="68" fill="none" stroke={strokeSoft} />
        </g>
      )
    case 'careerconnect':
      return (
        <g>
          {[46, 94, 142].map((y, i) => (
            <g key={y}>
              <rect x="38" y={y} width="324" height="36" rx="8" fill={i === 0 ? fillSoft : 'rgba(255,255,255,0.02)'} stroke={i === 0 ? stroke : strokeSoft} />
              <circle cx="62" cy={y + 18} r="8" fill={fillSoft} stroke={stroke} />
              <line x1="82" y1={y + 13} x2="184" y2={y + 13} stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
              <line x1="82" y1={y + 24} x2="146" y2={y + 24} stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
              <rect x="298" y={y + 10} width="48" height="16" rx="8" fill={fillSoft} stroke={stroke} />
            </g>
          ))}
        </g>
      )
    case 'ai-pdf-chatbot':
      return (
        <g>
          <rect x="44" y="42" width="122" height="142" rx="10" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <line x1="62" y1="68" x2="146" y2="68" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="86" x2="138" y2="86" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="104" x2="146" y2="104" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="122" x2="122" y2="122" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <rect x="190" y="54" width="164" height="36" rx="12" fill="rgba(255,255,255,0.03)" stroke={strokeSoft} />
          <rect x="208" y="104" width="146" height="44" rx="12" fill={fillSoft} stroke={stroke} />
        </g>
      )
    case 'caparyai':
      return (
        <g>
          <rect x="46" y="40" width="308" height="104" rx="12" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <rect x="100" y="114" width="200" height="16" rx="6" fill={fillSoft} stroke={stroke} />
          <line x1="62" y1="164" x2="176" y2="164" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
          <line x1="194" y1="164" x2="338" y2="164" stroke={strokeSoft} strokeWidth="5" strokeLinecap="round" />
          <line x1="62" y1="180" x2="264" y2="180" stroke={strokeSoft} strokeWidth="5" strokeLinecap="round" />
        </g>
      )
    case 'flixerchat':
      return (
        <g>
          <rect x="46" y="46" width="170" height="34" rx="14" fill="rgba(255,255,255,0.03)" stroke={strokeSoft} />
          <rect x="184" y="92" width="170" height="34" rx="14" fill={fillSoft} stroke={stroke} />
          <rect x="46" y="138" width="140" height="34" rx="14" fill="rgba(255,255,255,0.03)" stroke={strokeSoft} />
        </g>
      )
    case 'taskflow':
      return (
        <g>
          {[46, 86, 126, 166].map((y, i) => (
            <g key={y}>
              <rect x="58" y={y - 12} width="284" height="28" rx="7" fill={i === 1 ? fillSoft : 'rgba(255,255,255,0.02)'} stroke={i === 1 ? stroke : strokeSoft} />
              <circle cx="78" cy={y + 2} r="7" fill={i < 2 ? fillSoft : 'none'} stroke={i < 2 ? stroke : strokeSoft} strokeWidth="2" />
              <line x1="98" y1={y + 2} x2={210 + (i % 2) * 56} y2={y + 2} stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
    case 'expense-tracker':
      return (
        <g>
          {[
            { x: 64, h: 48 },
            { x: 112, h: 86 },
            { x: 160, h: 64 },
            { x: 208, h: 112 },
            { x: 256, h: 78 },
            { x: 304, h: 98 },
          ].map((b, i) => (
            <rect
              key={b.x}
              x={b.x}
              y={178 - b.h}
              width="32"
              height={b.h}
              rx="6"
              fill={i % 2 === 1 ? fillSoft : 'rgba(255,255,255,0.03)'}
              stroke={i % 2 === 1 ? stroke : strokeSoft}
            />
          ))}
        </g>
      )
    case 'ai-text-utility':
      return (
        <g>
          <rect x="50" y="44" width="300" height="132" rx="12" fill="rgba(255,255,255,0.02)" stroke={strokeSoft} />
          <line x1="74" y1="74" x2="292" y2="74" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <line x1="74" y1="98" x2="322" y2="98" stroke={strokeSoft} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="74" y1="120" x2="254" y2="120" stroke={strokeSoft} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="74" y1="142" x2="196" y2="142" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )
    case 'qr-generator':
      return (
        <g>
          <rect x="132" y="42" width="136" height="136" rx="12" fill="rgba(255,255,255,0.02)" stroke={stroke} />
          {[
            [148, 58, 34, 34],
            [218, 58, 34, 34],
            [148, 128, 34, 34],
          ].map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="4" fill={fillSoft} stroke={stroke} strokeWidth="2" />
          ))}
          {[
            [196, 108],
            [218, 108],
            [240, 108],
            [196, 130],
            [240, 130],
            [218, 150],
            [240, 150],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" rx="2" fill="rgba(255, 138, 0, 0.35)" />
          ))}
        </g>
      )
    default:
      return null
  }
}

export default function ProjectThumbnail({ project }) {
  const iconName = project.motif?.icon || 'code'
  const label = project.motif?.label || project.type || 'PROJECT'

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #131519 0%, #0B0C0E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Warm orange ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 138, 0, 0.16) 0%, rgba(255, 138, 0, 0.04) 42%, transparent 72%)',
        }}
      />

      {/* Top window chrome dots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 14,
          left: 16,
          display: 'flex',
          gap: 6,
          zIndex: 2,
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255, 138, 0, 0.65)' }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.18)' }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.12)' }} />
      </div>

      {/* Custom vector wireframe motif */}
      <svg
        viewBox="0 0 400 225"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.9,
        }}
        preserveAspectRatio="xMidYMid slice"
      >
        <MotifBackdrop variant={project.id} />
      </svg>

      {/* Crisp center badge */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          padding: '0 18px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            display: 'grid',
            placeItems: 'center',
            fontSize: 24,
            color: '#FF9D1A',
            background: 'rgba(11, 12, 14, 0.84)',
            border: '1px solid rgba(255, 138, 0, 0.42)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.55), 0 0 26px -6px rgba(255, 138, 0, 0.55)',
          }}
        >
          <TechIcon name={iconName} />
        </div>

        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 15,
            fontWeight: 700,
            color: '#F5F5F5',
            letterSpacing: '-0.01em',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.9)',
          }}
        >
          {project.shortTitle || project.title}
        </span>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#FF9D1A',
            padding: '3px 9px',
            borderRadius: 999,
            background: 'rgba(11, 12, 14, 0.78)',
            border: '1px solid rgba(255, 138, 0, 0.28)',
          }}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

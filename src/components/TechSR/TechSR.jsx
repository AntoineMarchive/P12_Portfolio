import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import './TechSR.scss'

// ── Icônes SVG inline ──────────────────────────────────────────────────────
const MonitorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
)
const ServerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <circle cx="6" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="6" cy="18" r="1" fill="currentColor" stroke="none" />
    <line x1="10" y1="6" x2="14" y2="6" />
    <line x1="10" y1="18" x2="14" y2="18" />
  </svg>
)
const NetworkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="4" r="2" />
    <circle cx="4" cy="20" r="2" />
    <circle cx="20" cy="20" r="2" />
    <line x1="12" y1="6" x2="12" y2="13" />
    <line x1="12" y1="13" x2="5" y2="18.5" />
    <line x1="12" y1="13" x2="19" y2="18.5" />
    <circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none" />
  </svg>
)
const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
    <path d="M8 11h6M11 8v6" />
  </svg>
)
const HeadsetIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
    <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
)
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

// Illustration réseau décorative SVG (nœuds + liaisons)
const NetworkIllustration = () => (
  <svg className="techsr__illustration" viewBox="0 0 400 300" fill="none" aria-hidden="true">
    {/* Liaisons */}
    <line x1="80" y1="60" x2="200" y2="150" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="320" y1="60" x2="200" y2="150" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="200" y1="150" x2="120" y2="250" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="200" y1="150" x2="280" y2="250" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="80" y1="60" x2="320" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="120" y1="250" x2="280" y2="250" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="80" y1="60" x2="40" y2="160" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="320" y1="60" x2="360" y2="160" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    {/* Nœuds principaux */}
    <circle cx="200" cy="150" r="10" fill="currentColor" opacity="0.3" />
    <circle cx="200" cy="150" r="5" fill="currentColor" opacity="0.6" />
    <circle cx="80" cy="60" r="7" fill="currentColor" opacity="0.25" />
    <circle cx="320" cy="60" r="7" fill="currentColor" opacity="0.25" />
    <circle cx="120" cy="250" r="7" fill="currentColor" opacity="0.25" />
    <circle cx="280" cy="250" r="7" fill="currentColor" opacity="0.25" />
    {/* Nœuds secondaires */}
    <circle cx="40" cy="160" r="5" fill="currentColor" opacity="0.2" />
    <circle cx="360" cy="160" r="5" fill="currentColor" opacity="0.2" />
    <circle cx="200" cy="40" r="4" fill="currentColor" opacity="0.15" />
    <line x1="200" y1="44" x2="200" y2="90" stroke="currentColor" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
    {/* Labels texte décoratifs */}
    <text x="74" y="50" fontSize="7" fill="currentColor" opacity="0.4" textAnchor="middle">SERVER</text>
    <text x="325" y="50" fontSize="7" fill="currentColor" opacity="0.4" textAnchor="middle">CLIENT</text>
    <text x="118" y="265" fontSize="7" fill="currentColor" opacity="0.4" textAnchor="middle">AD / GPO</text>
    <text x="280" y="265" fontSize="7" fill="currentColor" opacity="0.4" textAnchor="middle">FIREWALL</text>
    <text x="197" y="147" fontSize="6" fill="currentColor" opacity="0.5" textAnchor="middle">SWITCH</text>
  </svg>
)

// ── Données des catégories ─────────────────────────────────────────────────
const categories = [
  {
    icon: <MonitorIcon />,
    color: '#2563EB',
    bg: 'rgba(37, 99, 235, 0.1)',
    title: "Systèmes d'exploitation",
    skills: ['Windows 10', 'Windows 11 Pro', 'Windows Server'],
  },
  {
    icon: <ServerIcon />,
    color: '#7C3AED',
    bg: 'rgba(124, 58, 237, 0.1)',
    title: 'Virtualisation',
    skills: ['VMware', 'ESXi'],
  },
  {
    icon: <NetworkIcon />,
    color: '#0891B2',
    bg: 'rgba(8, 145, 178, 0.1)',
    title: 'Administration réseau',
    skills: ['Active Directory', 'GPO'],
  },
  {
    icon: <WrenchIcon />,
    color: '#059669',
    bg: 'rgba(5, 150, 105, 0.1)',
    title: 'Installation & Déploiement',
    skills: ['Installation & configuration PC', 'Déploiement de postes', 'Migration de profils'],
  },
  {
    icon: <SearchIcon />,
    color: '#D97706',
    bg: 'rgba(217, 119, 6, 0.1)',
    title: 'Diagnostic',
    skills: ['Diagnostic matériel', 'Diagnostic logiciel'],
  },
  {
    icon: <HeadsetIcon />,
    color: '#DC2626',
    bg: 'rgba(220, 38, 38, 0.1)',
    title: 'Support utilisateurs',
    skills: ['Support N1', 'Support N2', 'Outils de ticketing'],
  },
  {
    icon: <ShieldIcon />,
    color: '#0F766E',
    bg: 'rgba(15, 118, 110, 0.1)',
    title: 'Sécurité & Maintenance',
    skills: ['Sauvegardes', 'Bonnes pratiques de sécurité'],
  },
]

function CategoryCard({ category }) {
  return (
    <div className="techsr-card">
      <div
        className="techsr-card__icon"
        style={{ '--icon-color': category.color, '--icon-bg': category.bg }}
      >
        {category.icon}
      </div>
      <h3 className="techsr-card__title">{category.title}</h3>
      <ul className="techsr-card__skills">
        {category.skills.map((skill) => (
          <li key={skill} className="techsr-card__skill">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function TechSR() {
  const [titleRef, titleVisible] = useIntersectionObserver()
  const [gridRef, gridVisible] = useIntersectionObserver()

  return (
    <section className="techsr" id="techsr">
      {/* Blobs décoratifs */}
      <div className="techsr__blob techsr__blob--1" aria-hidden="true" />
      <div className="techsr__blob techsr__blob--2" aria-hidden="true" />

      {/* Illustration réseau en fond */}
      <NetworkIllustration />

      <div className="container">
        <div className="techsr__header">
          <span className="techsr__tag">Parcours professionnel</span>
          <h2
            ref={titleRef}
            className={`techsr__title ${titleVisible ? 'visible' : ''}`}
          >
            Technicien Systèmes &amp; Réseaux
          </h2>
          <p className="techsr__subtitle">
            Expérience en support informatique, administration système et déploiement réseau
          </p>
        </div>

        <div
          ref={gridRef}
          className={`techsr__grid stagger-children ${gridVisible ? 'visible' : ''}`}
        >
          {categories.map((cat) => (
            <CategoryCard key={cat.title} category={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}

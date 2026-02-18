import './Hero.scss'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Decorative background elements */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__blob hero__blob--3" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">Bonjour, je suis</p>
          <h1 className="hero__title">
            Antoine Marchive
          </h1>
          <h2 className="hero__subtitle">
            Développeur <span className="hero__subtitle-accent">Web</span> &amp;{' '}
            <span className="hero__subtitle-accent">Salesforce</span>
          </h2>
          <p className="hero__description">
            Reconverti depuis la viticulture, je conçois des interfaces web modernes
            et des solutions Salesforce sur mesure. Rigoureux, curieux et passionné
            par les technologies numériques.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              Voir mes projets
            </a>
            <a href="#profil" className="hero__btn hero__btn--outline">
              En savoir plus
            </a>
          </div>
        </div>

        <div className="hero__badge-group">
          <div className="hero__badge">
            <span className="hero__badge-icon">⚡</span>
            <div>
              <strong>React</strong>
              <span>Front-End</span>
            </div>
          </div>
          <div className="hero__badge">
            <span className="hero__badge-icon">☁</span>
            <div>
              <strong>Salesforce</strong>
              <span>CRM &amp; Apex</span>
            </div>
          </div>
          <div className="hero__badge">
            <span className="hero__badge-icon">🎨</span>
            <div>
              <strong>UI/UX</strong>
              <span>Responsive</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

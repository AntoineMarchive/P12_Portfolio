import { useEffect, useState } from 'react'
import './Header.scss'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#hero" className="header__logo">
          AM<span className="header__logo-dot">.</span>
        </a>

        <button
          className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <a href="#profil" onClick={handleNavClick}>Profil</a>
          <a href="#techsr" onClick={handleNavClick}>Sys &amp; Réseaux</a>
          <a href="#skills" onClick={handleNavClick}>Web Dev</a>
          <a href="#projects" onClick={handleNavClick}>Projets</a>
          <a
            href="https://antoinemarchive.com"
            target="_blank"
            rel="noopener noreferrer"
            className="header__nav-cta"
            onClick={handleNavClick}
          >
            Page Pro ↗
          </a>
        </nav>
      </div>
    </header>
  )
}

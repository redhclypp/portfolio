import { useEffect, useState } from 'react'

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24)

      const marker = window.scrollY + window.innerHeight * 0.32
      let currentSection = 'hero'
      document.querySelectorAll('section[id]').forEach(section => {
        if ((section as HTMLElement).offsetTop <= marker) currentSection = section.id
      })
      setActiveSection(currentSection)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  return (
    <nav className={scrolled ? 'is-scrolled' : undefined} data-theme={activeSection}>
      <div className="nav-brand">
        <span className="nav-name">Meysya's Portfolio</span>
      </div>

      <ul className="nav-links">
        {links.map(l => (
          <li key={l.href}><a href={l.href} className={l.href === '#hero' ? 'active' : ''}>{l.label}</a></li>
        ))}
      </ul>

      <div className="nav-right">
        <a href="#contact" className="nav-cta">Let's Talk</a>

        <button
          className={`nav-menu-btn ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      <div className={`nav-mobile-panel ${open ? 'is-open' : ''}`}>
        <ul>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta nav-mobile-cta" onClick={() => setOpen(false)}>Let's Talk</a>
      </div>

      {open && <div className="nav-mobile-backdrop" onClick={() => setOpen(false)}></div>}
    </nav>
  )
}
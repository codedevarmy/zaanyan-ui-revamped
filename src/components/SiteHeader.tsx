import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { PartnerNavDropdown } from '@/components/PartnerAccessMenu'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return <>
    <div className="site-header-topline">
      <div className="mx-auto flex min-h-[34px] max-w-7xl items-center justify-between px-5">
        <span>Thoughtful journeys. Personal service.</span>
        <a href="tel:+918886604660">+91 88866 04660</a>
      </div>
    </div>
    <header className="site-header-react">
      <nav aria-label="Main navigation" className="site-nav-react mx-auto flex max-w-7xl items-center justify-between gap-5 px-5">
        <Link to="/" className="site-brand-react" aria-label="Zaanyan Travels home">
          <img src="/images/zaanyan-logo.png" alt="Zaanyan Travels" />
        </Link>
        <button
          type="button"
          className="site-nav-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="site-nav-links" className="site-nav-links" data-open={menuOpen}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/destinations" search={{ dest: 'all' }} onClick={() => setMenuOpen(false)}>Destinations</Link>
          <Link to="/tours" onClick={() => setMenuOpen(false)}>Tours</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <PartnerNavDropdown />
          <a href="mailto:info@zaanyantravels.com">Talk to us</a>
        </div>
      </nav>
    </header>
  </>
}

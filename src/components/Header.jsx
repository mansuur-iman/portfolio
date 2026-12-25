import { useState } from 'react'
import Icon from './Icon.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 bg-cream/80 backdrop-blur-md border-b border-border-hairline/60">
      <div className="max-w-[1200px] mx-auto px-md md:px-lg py-sm flex items-center justify-between gap-md">
        <a href="#top" className="font-display text-label-md uppercase tracking-widest text-ink hover:text-orange-deep transition-colors">
          MANSUR IMAN
        </a>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-lg">
          <a href="#about" className="font-body text-label-md text-ink-muted hover:text-ink transition-colors">
            Who I Am
          </a>
          <a href="#services" className="font-body text-label-md text-ink-muted hover:text-ink transition-colors">
            Services
          </a>
          <a href="#work" className="font-body text-label-md text-ink-muted hover:text-ink transition-colors">
            Work
          </a>
          <a href="#contact" className="font-body text-label-md text-ink-muted hover:text-ink transition-colors">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-xs">
          <a href="#contact" className="inline-flex items-center gap-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-accent rounded-full">
            <span className="px-md py-xs rounded-full bg-surface/65 group-hover:bg-surface/90 backdrop-blur-md border border-ink/70 font-display text-label-md tracking-wider uppercase text-ink transition-all shadow-sm">
              CONTACT
            </span>
            <span className="w-8 h-8 rounded-full bg-orange-accent/90 group-hover:bg-orange-deep backdrop-blur-md border border-surface/40 text-on-orange hidden sm:inline-flex items-center justify-center transition-colors shadow-sm" aria-hidden="true">
              <Icon name="arrow_outward" className="text-body-md" />
            </span>
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav-drawer" aria-label="Toggle navigation menu" className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface/70 backdrop-blur-md border border-border-hairline text-ink">
            <Icon name="menu" className="text-title-lg" />
          </button>
        </div>
      </div>
      <nav id="mobile-nav-drawer" aria-label="Mobile navigation" hidden={!open} onClick={() => setOpen(false)} className="md:hidden border-t border-border-hairline/70 bg-cream/95 backdrop-blur-md px-md py-sm">
        <div className="flex flex-col gap-xs">
          <a href="#about" className="mobile-nav-link py-xs font-body text-body-md text-ink hover:text-orange-deep">
            Who I Am
          </a>
          <a href="#services" className="mobile-nav-link py-xs font-body text-body-md text-ink hover:text-orange-deep">
            Services
          </a>
          <a href="#work" className="mobile-nav-link py-xs font-body text-body-md text-ink hover:text-orange-deep">
            Work
          </a>
          <a href="#contact" className="mobile-nav-link py-xs font-body text-body-md text-ink hover:text-orange-deep">
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}

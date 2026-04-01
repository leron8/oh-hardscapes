import { NavLink } from 'react-router-dom'
import { COMPANY } from '../lib/constants.js'
import { CallNowLink } from './CallNowLink.jsx'
import { Logo } from './Logo.jsx'

const navLinkClass = ({ isActive }) =>
  [
    'text-sm font-semibold tracking-wide transition',
    isActive ? 'text-moss-200' : 'text-stone-200 hover:text-stone-50',
  ].join(' ')

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-stone-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="shrink-0">
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <CallNowLink className="inline-flex items-center gap-2 rounded-md bg-moss-600 px-3 py-2 text-sm font-extrabold tracking-wide text-stone-50 shadow-hard ring-1 ring-moss-300/30 transition hover:bg-moss-500 focus-visible:outline-none">
          <span className="hidden sm:inline">Call Now</span>
          <span className="font-black">{COMPANY.phoneDisplay}</span>
        </CallNowLink>
      </div>
    </header>
  )
}


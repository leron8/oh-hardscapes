import { NavLink } from 'react-router-dom'
import { COMPANY } from '../lib/constants.js'
import { CallNowLink } from './CallNowLink.jsx'
import { Logo } from './Logo.jsx'

const navLinkClass = ({ isActive }) =>
  [
    'text-sm font-semibold tracking-wide transition',
    isActive ? 'text-moss-200' : 'text-stone-200 hover:text-stone-50',
  ].join(' ')

const mobileNavLinkClass = ({ isActive }) =>
  [
    'flex-1 border-b-2 py-2.5 text-center text-xs font-black uppercase tracking-[0.18em] transition',
    isActive
      ? 'border-moss-300 text-moss-200'
      : 'border-transparent text-stone-300 hover:text-stone-50',
  ].join(' ')

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-stone-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <NavLink to="/" className="min-w-0">
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} className={navLinkClass} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>

        <CallNowLink className="inline-flex shrink-0 items-center gap-2 rounded-md bg-moss-600 px-3 py-2 text-sm font-extrabold tracking-wide text-stone-50 shadow-hard ring-1 ring-moss-300/30 transition hover:bg-moss-500 focus-visible:outline-none">
          <span className="hidden sm:inline">Call Now</span>
          <span className="whitespace-nowrap font-black">{COMPANY.phoneDisplay}</span>
        </CallNowLink>
      </div>

      <nav
        className="flex border-t border-white/10 md:hidden"
        aria-label="Primary mobile"
      >
        {NAV_LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} className={mobileNavLinkClass} end={end}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}


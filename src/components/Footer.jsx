import { COMPANY, SERVICE_AREAS } from '../lib/constants.js'
import { CallNowLink } from './CallNowLink.jsx'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-stone-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-sm font-extrabold tracking-wide text-stone-50">
            {COMPANY.name}
          </div>
          <div className="text-sm text-stone-300">
            Custom patios, retaining walls, and outdoor living spaces across{' '}
            {COMPANY.serviceAreaHeadline}.
          </div>
          <CallNowLink className="inline-flex items-center gap-2 rounded-md bg-moss-700 px-3 py-2 text-sm font-extrabold tracking-wide text-stone-50 ring-1 ring-moss-300/25 hover:bg-moss-600">
            Call {COMPANY.phoneDisplay}
          </CallNowLink>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-black uppercase tracking-widest text-stone-200">
            Service areas
          </div>
          <div className="text-sm text-stone-300">
            {SERVICE_AREAS.join(', ')}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-black uppercase tracking-widest text-stone-200">
            Hours
          </div>
          <div className="text-sm text-stone-300">
            Mon–Sat: 8am–6pm
            <br />
            Estimates by appointment
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Ohio Hardscapes LLC. All rights reserved.
      </div>
    </footer>
  )
}


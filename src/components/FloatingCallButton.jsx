import { COMPANY } from '../lib/constants.js'
import { CallNowLink } from './CallNowLink.jsx'

export function FloatingCallButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50 md:hidden">
      <CallNowLink className="inline-flex items-center justify-center rounded-full bg-earth-400 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-950 shadow-hard ring-1 ring-earth-200/40">
        Call Now
        <span className="sr-only"> {COMPANY.phoneDisplay}</span>
      </CallNowLink>
    </div>
  )
}


import { COMPANY } from '../lib/constants.js'

export function CallNowLink({ className = '', children }) {
  return (
    <a
      href={COMPANY.phoneTel}
      className={className}
      aria-label={`Call now ${COMPANY.phoneDisplay}`}
    >
      {children}
    </a>
  )
}


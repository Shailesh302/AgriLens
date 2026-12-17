import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Logo({ compact = false }) {
  const { tagline } = useLanguage()
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="AgriLens home">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-leaf shadow-card">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M7 21c5-1 7-7 9-14 2 7 4 13 9 14-5 1.2-7 5-9 9-2-4-4-7.8-9-9z" fill="currentColor" />
        </svg>
      </span>
      <span>
        <span className="block font-display text-xl leading-none text-forest-deep">AgriLens</span>
        {!compact && <span className="mt-1 block text-xs text-ink/70">{tagline}</span>}
      </span>
    </Link>
  )
}

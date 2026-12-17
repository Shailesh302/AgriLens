import { Globe, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LANGUAGES, useLanguage } from '../context/LanguageContext'
import Logo from './Logo'

const links = [
  { to: '/crops', key: 'nav.crops' },
  { to: '/check', key: 'nav.check' },
  { to: '/diseases', key: 'nav.library' },
  { to: '/assistant', key: 'nav.assistant' },
  { to: '/about', key: 'nav.about' }
]

function itemClass({ isActive }) {
  return `rounded-full px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-leaf text-forest' : 'text-ink/80 hover:bg-white hover:text-forest'}`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  return (
    <header className="sticky top-0 z-30 border-b border-forest/10 bg-mist/85 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Logo compact />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={itemClass}>{t(link.key)}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-forest/10 bg-white px-2 py-1 text-xs font-semibold text-forest" role="group" aria-label={t('nav.language')}>
            <Globe size={13} className="ml-1 hidden sm:inline" aria-hidden="true" />
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`rounded-full px-2 py-1 transition ${lang === item.code ? 'bg-forest text-white' : 'text-ink/75 hover:bg-leaf'}`}
                aria-pressed={lang === item.code}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-2xl border border-forest/10 bg-white lg:hidden" aria-expanded={open} aria-label="Open menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-page grid gap-2 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={itemClass} onClick={() => setOpen(false)}>{t(link.key)}</NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

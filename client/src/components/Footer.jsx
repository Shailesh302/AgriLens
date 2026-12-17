import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import Logo from './Logo'

const links = [
  ['/crops', 'nav.crops'],
  ['/check', 'nav.check'],
  ['/diseases', 'nav.library'],
  ['/assistant', 'nav.assistant'],
  ['/about', 'nav.about']
]

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="mt-16 border-t border-forest/10 bg-forest-deep text-leaf">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="[&_span]:text-white">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            {t('footer.tagline')}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t('footer.explore')}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map(([to, key]) => (
              <li key={to}><Link className="text-white/75 hover:text-white" to={to}>{t(key)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t('footer.references')}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li><a className="hover:text-white" href="https://icar.org.in/" target="_blank" rel="noreferrer">ICAR</a></li>
            <li><a className="hover:text-white" href="https://webapps.iihr.res.in/" target="_blank" rel="noreferrer">ICAR-IIHR</a></li>
            <li><a className="hover:text-white" href="https://krishi.maharashtra.gov.in/" target="_blank" rel="noreferrer">Maharashtra Agriculture Dept</a></li>
            <li><a className="hover:text-white" href="https://vistaar.maharashtra.gov.in/" target="_blank" rel="noreferrer">MahaVISTAAR</a></li>
            <li><a className="hover:text-white" href="https://www.fao.org/" target="_blank" rel="noreferrer">FAO</a></li>
            <li><a className="hover:text-white" href="https://plantwiseplusknowledgebank.org/" target="_blank" rel="noreferrer">PlantwisePlus</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-4 text-xs text-white/60">{t('footer.copyright')}</p>
      </div>
    </footer>
  )
}

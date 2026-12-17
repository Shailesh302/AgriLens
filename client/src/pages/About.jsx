import { ExternalLink } from 'lucide-react'
import Disclaimer from '../components/Disclaimer'
import { useLanguage } from '../context/LanguageContext'

const portals = [
  ['ICAR', 'https://icar.org.in/'],
  ['ICAR-IIHR', 'https://webapps.iihr.res.in/'],
  ['Maharashtra Agriculture Department', 'https://krishi.maharashtra.gov.in/'],
  ['MahaVISTAAR', 'https://vistaar.maharashtra.gov.in/'],
  ['FAO', 'https://www.fao.org/'],
  ['PlantwisePlus', 'https://plantwiseplusknowledgebank.org/']
]

export default function About() {
  const { t } = useLanguage()
  return (
    <div className="container-page py-10">
      <p className="eyebrow">{t('about.eyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('about.heading')}</h1>
      <div className="mt-8 grid gap-4">
        <section className="card p-6">
          <h2 className="text-2xl">{t('about.whatTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{t('about.whatBody')}</p>
        </section>
        <section className="card p-6">
          <h2 className="text-2xl">{t('about.whoTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{t('about.whoBody')}</p>
        </section>
        <section className="card p-6">
          <h2 className="text-2xl">{t('about.howTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{t('about.howBody')}</p>
        </section>
        <section className="card p-6">
          <h2 className="text-2xl">{t('about.whyTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{t('about.whyBody')}</p>
        </section>
        <section className="card p-6">
          <h2 className="text-2xl">{t('about.sourcesTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{t('about.sourcesBody')}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {portals.map(([name, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-mist px-4 py-3 text-sm font-semibold text-forest hover:bg-leaf transition w-full">
                  {name} <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="mt-6"><Disclaimer /></div>
    </div>
  )
}

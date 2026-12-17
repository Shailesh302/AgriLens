import { ArrowRight, BookOpen, Leaf, Search, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import CropCard from '../components/CropCard'
import Disclaimer from '../components/Disclaimer'
import SavedAndRecent from '../components/SavedAndRecent'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { matchDiseases } from '../utils/matching'

export default function Home() {
  const { dataset } = useData()
  const { t, localizeDisease, localizeRelevance } = useLanguage()
  const example = matchDiseases(dataset, 'rice', ['rice-brown-spots', 'rice-wilting'])
  const top = example.results[0]
  const topDisease = localizeDisease(top.disease)
  const topRelevance = localizeRelevance(top.relevance)

  const steps = [
    [t('home.step1Title'), t('home.step1Copy')],
    [t('home.step2Title'), t('home.step2Copy')],
    [t('home.step3Title'), t('home.step3Copy')]
  ]

  const benefits = [
    [t('home.benefit1Title'), t('home.benefit1Copy')],
    [t('home.benefit2Title'), t('home.benefit2Copy')],
    [t('home.benefit3Title'), t('home.benefit3Copy')],
    [t('home.benefit4Title'), t('home.benefit4Copy')]
  ]

  return (
    <div>
      <section className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="eyebrow">AgriLens</p>
          <h1 className="mt-3 max-w-xl text-4xl leading-tight sm:text-6xl">{t('home.heroTitle')}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            {t('home.heroBody')}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/crops" className="btn-primary">{t('home.exploreCrops')} <ArrowRight size={16} /></Link>
            <Link to="/check" className="btn-secondary">{t('home.checkSymptoms')}</Link>
          </div>
        </div>
        <div className="card p-5 sm:p-6">
          <p className="eyebrow">{t('home.exampleEyebrow')}</p>
          <h2 className="mt-2 text-3xl">{t('home.exampleTitle')}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            {t('home.exampleNote')}
          </p>
          <div className="mt-5 rounded-2xl bg-leaf p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-forest">{topRelevance.label}</p>
            <p className="mt-1 font-display text-2xl text-forest-deep">{topDisease.name}</p>
            <p className="mt-2 text-sm text-ink/80">
              {top.matchCount} / {top.selectedCount} {t('results.documentedOverlap')}
            </p>
          </div>
          <Link to="/results?crop=rice&symptoms=rice-brown-spots,rice-wilting" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
            {t('home.openComparison')} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="container-page pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{t('home.cropsEyebrow')}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{t('home.cropsHeading')}</h2>
          </div>
          <Link to="/crops" className="hidden text-sm font-semibold text-forest sm:inline">{t('home.viewAll')}</Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dataset.crops.slice(0, 3).map((crop) => <CropCard key={crop.id} crop={crop} />)}
        </div>
      </section>

      <section className="container-page py-14">
        <p className="eyebrow">{t('home.howEyebrow')}</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">{t('home.howHeading')}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(([title, copy], index) => (
            <article key={title} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-leaf font-display text-lg text-forest">{index + 1}</span>
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pb-4">
        <p className="eyebrow">{t('home.whyEyebrow')}</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">{t('home.whyHeading')}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {benefits.map(([title, copy], index) => {
            const Icon = [Search, BookOpen, ShieldAlert, Leaf][index]
            return (
              <article key={title} className="card flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest text-white"><Icon size={18} /></span>
                <div>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{copy}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <SavedAndRecent />

      <section className="container-page py-12">
        <Disclaimer />
      </section>
    </div>
  )
}

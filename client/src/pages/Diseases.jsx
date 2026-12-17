import { Bookmark, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { useSaved } from '../context/SavedContext'

export default function Diseases() {
  const { dataset } = useData()
  const { t, localizeCrop, localizeDisease } = useLanguage()
  const { isDiseaseSaved, toggleSaveDisease } = useSaved()
  const [query, setQuery] = useState('')
  const [cropId, setCropId] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)

  const diseases = useMemo(() => {
    return dataset.diseases.filter((disease) => {
      const localized = localizeDisease(disease)
      const cropOk = cropId === 'all' || disease.cropId === cropId
      const savedOk = !savedOnly || isDiseaseSaved(disease.id)
      const value = query.trim().toLowerCase()
      const text = `${disease.name} ${localized.name} ${disease.description} ${localized.description} ${disease.pathogen || ''}`.toLowerCase()
      return cropOk && savedOk && (!value || text.includes(value))
    })
  }, [dataset.diseases, query, cropId, savedOnly, isDiseaseSaved, localizeDisease])

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{t('diseases.eyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('diseases.heading')}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">{t('diseases.subtitle')}</p>
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex flex-1 items-center gap-3 rounded-full border border-forest/10 bg-white px-4 py-3">
          <Search size={18} className="text-forest" aria-hidden="true" />
          <span className="sr-only">Search diseases</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('diseases.searchPlaceholder')}
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCropId('all')}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${cropId === 'all' ? 'bg-forest text-white' : 'bg-white ring-1 ring-forest/10'}`}
          >
            {t('diseases.allCrops')}
          </button>
          {dataset.crops.map((crop) => (
            <button
              key={crop.id}
              type="button"
              onClick={() => setCropId(crop.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${cropId === crop.id ? 'bg-forest text-white' : 'bg-white ring-1 ring-forest/10'}`}
            >
              {localizeCrop(crop).name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            aria-pressed={savedOnly}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${savedOnly ? 'bg-leaf text-forest ring-1 ring-forest/30' : 'bg-white ring-1 ring-forest/10'}`}
          >
            <Bookmark size={14} aria-hidden="true" className={savedOnly ? 'fill-current' : ''} />
            {t('saved.savedGuide')}
          </button>
        </div>
      </div>
      {diseases.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <h2 className="text-2xl">{t('diseases.emptyTitle')}</h2>
          <p className="mt-2 text-sm text-ink/70">{t('diseases.emptyBody')}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {diseases.map((rawDisease) => {
            const disease = localizeDisease(rawDisease)
            const crop = localizeCrop(dataset.crops.find((item) => item.id === disease.cropId))
            const saved = isDiseaseSaved(disease.id)
            return (
              <article key={disease.id} className="card p-5 hover:-translate-y-1 hover:shadow-card">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-forest">{crop?.name}</p>
                  <button
                    type="button"
                    onClick={() => toggleSaveDisease(disease.id)}
                    aria-pressed={saved}
                    aria-label={saved ? `${t('saved.savedGuide')} ${disease.name}` : `${t('saved.saveGuide')} ${disease.name}`}
                    className={`rounded-full p-1.5 transition ${saved ? 'bg-leaf text-forest' : 'text-ink/45 hover:bg-mist hover:text-forest'}`}
                  >
                    <Bookmark size={16} aria-hidden="true" className={saved ? 'fill-current' : ''} />
                  </button>
                </div>
                <h2 className="mt-1 text-2xl">{disease.name}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{disease.description}</p>
                <Link to={`/diseases/${disease.id}`} className="mt-4 inline-block text-sm font-semibold text-forest hover:underline">
                  {t('diseases.viewDetails')}
                </Link>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

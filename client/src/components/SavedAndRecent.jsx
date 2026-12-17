import { Bookmark, Clock, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { useSaved } from '../context/SavedContext'

export default function SavedAndRecent() {
  const { dataset } = useData()
  const { t, localizeCrop, localizeDisease } = useLanguage()
  const { savedDiseases, recentCrops, recentDiseases, toggleSaveDisease, clearHistory } = useSaved()

  const savedList = savedDiseases
    .map((id) => dataset.diseases.find((item) => item.id === id))
    .filter(Boolean)
    .map(localizeDisease)
  const recentCropList = recentCrops
    .map((id) => dataset.crops.find((item) => item.id === id))
    .filter(Boolean)
    .map(localizeCrop)
  const recentDiseaseList = recentDiseases
    .map((id) => dataset.diseases.find((item) => item.id === id))
    .filter(Boolean)
    .map(localizeDisease)

  if (savedList.length === 0 && recentCropList.length === 0 && recentDiseaseList.length === 0) {
    return null
  }

  return (
    <section className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t('saved.eyebrow')}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{t('saved.heading')}</h2>
        </div>
        {(recentCropList.length > 0 || recentDiseaseList.length > 0) && (
          <button type="button" onClick={clearHistory} className="btn-secondary text-xs">
            <Trash2 size={14} aria-hidden="true" /> {t('saved.clearRecent')}
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-center gap-2 text-forest">
            <Bookmark size={18} aria-hidden="true" />
            <h3 className="text-xl">{t('saved.savedTitle')}</h3>
          </div>
          {savedList.length === 0 ? (
            <p className="mt-3 text-sm text-ink/65">{t('saved.emptySaved')}</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {savedList.map((disease) => {
                const crop = localizeCrop(dataset.crops.find((c) => c.id === disease.cropId))
                return (
                  <li key={disease.id} className="flex items-center justify-between gap-2 rounded-2xl bg-mist px-3.5 py-2.5">
                    <div className="min-w-0">
                      <Link to={`/diseases/${disease.id}`} className="block truncate text-sm font-semibold text-forest hover:underline">
                        {disease.name}
                      </Link>
                      {crop && <span className="text-xs text-ink/60">{crop.name}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveDisease(disease.id)}
                      aria-label={`Remove ${disease.name}`}
                      className="rounded-full p-1.5 text-ink/50 hover:bg-white hover:text-forest"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 text-forest">
            <Clock size={18} aria-hidden="true" />
            <h3 className="text-xl">{t('saved.recentCropsTitle')}</h3>
          </div>
          {recentCropList.length === 0 ? (
            <p className="mt-3 text-sm text-ink/65">—</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {recentCropList.map((crop) => (
                <Link key={crop.id} to={`/crops/${crop.id}`} className="rounded-full bg-leaf px-3.5 py-2 text-sm font-semibold text-forest hover:bg-forest hover:text-white transition">
                  {crop.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 text-forest">
            <Clock size={18} aria-hidden="true" />
            <h3 className="text-xl">{t('saved.recentDiseasesTitle')}</h3>
          </div>
          {recentDiseaseList.length === 0 ? (
            <p className="mt-3 text-sm text-ink/65">—</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {recentDiseaseList.map((disease) => (
                <li key={disease.id}>
                  <Link to={`/diseases/${disease.id}`} className="block rounded-2xl bg-mist px-3.5 py-2 text-sm font-semibold text-forest hover:bg-leaf transition">
                    {disease.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

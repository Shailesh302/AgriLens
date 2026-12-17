import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import CropCard from '../components/CropCard'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

export default function Crops() {
  const { dataset } = useData()
  const { t, localizeCrop, localizeSymptom } = useLanguage()
  const [query, setQuery] = useState('')
  const [symptomId, setSymptomId] = useState('all')

  const crops = useMemo(() => {
    const value = query.trim().toLowerCase()
    return dataset.crops.filter((crop) => {
      const localized = localizeCrop(crop)
      const symptomOk = symptomId === 'all' || crop.commonSymptoms?.includes(symptomId)
      const textOk =
        !value ||
        crop.name.toLowerCase().includes(value) ||
        localized.name.toLowerCase().includes(value) ||
        crop.scientificName.toLowerCase().includes(value) ||
        crop.description.toLowerCase().includes(value) ||
        localized.description.toLowerCase().includes(value)
      return symptomOk && textOk
    })
  }, [dataset.crops, query, symptomId, localizeCrop])

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{t('crops.eyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('crops.heading')}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">{t('crops.subtitle')}</p>
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="flex flex-1 max-w-xl items-center gap-3 rounded-full border border-forest/10 bg-white px-4 py-3 shadow-sm">
          <Search size={18} className="text-forest" aria-hidden="true" />
          <span className="sr-only">Search crops</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('crops.searchPlaceholder')}
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-ink/80">
          <span className="sr-only">{t('crops.filterBySymptom')}</span>
          <select
            value={symptomId}
            onChange={(event) => setSymptomId(event.target.value)}
            className="rounded-full border border-forest/10 bg-white px-4 py-3 text-sm font-medium outline-none shadow-sm"
            aria-label={t('crops.filterBySymptom')}
          >
            <option value="all">{t('crops.allSymptoms')}</option>
            {dataset.symptoms.map((symptom) => (
              <option key={symptom.id} value={symptom.id}>
                {localizeSymptom(symptom).name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {crops.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <h2 className="text-2xl">{t('crops.emptyTitle')}</h2>
          <p className="mt-2 text-sm text-ink/70">{t('crops.emptyBody')}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {crops.map((crop) => <CropCard key={crop.id} crop={crop} />)}
        </div>
      )}
    </div>
  )
}

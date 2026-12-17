import { Bookmark, ExternalLink } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Disclaimer from '../components/Disclaimer'
import ReadAloudButton from '../components/ReadAloudButton'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { useSaved } from '../context/SavedContext'

function Block({ title, items }) {
  if (!items?.length) return null
  return (
    <section className="card p-6">
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/80">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  )
}

export default function DiseaseDetail() {
  const { id } = useParams()
  const { dataset } = useData()
  const { t, localizeCrop, localizeSymptom, localizeDisease } = useLanguage()
  const { isDiseaseSaved, toggleSaveDisease, recordDiseaseView } = useSaved()
  const rawDisease = dataset.diseases.find((item) => item.id === id)
  const disease = localizeDisease(rawDisease)

  useEffect(() => {
    if (disease?.id) recordDiseaseView(disease.id)
  }, [disease?.id, recordDiseaseView])

  const speechText = useMemo(() => {
    if (!disease) return ''
    const parts = [
      disease.name,
      disease.description,
      disease.prevention?.length ? `General prevention guidance: ${disease.prevention.join('. ')}` : ''
    ]
    return parts.filter(Boolean).join('. ')
  }, [disease])

  if (!disease) {
    return (
      <div className="container-page py-16">
        <h1 className="text-4xl">{t('diseases.notFound')}</h1>
        <Link to="/diseases" className="btn-primary mt-6">{t('diseases.backToLibrary')}</Link>
      </div>
    )
  }

  const crop = localizeCrop(dataset.crops.find((item) => item.id === disease.cropId))
  const sources = dataset.sources.filter((source) => disease.sources.includes(source.id))
  const symptoms = disease.symptoms
    .map((symptomId) => dataset.symptoms.find((item) => item.id === symptomId))
    .filter(Boolean)
    .map(localizeSymptom)
  const saved = isDiseaseSaved(disease.id)

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{crop?.name}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{disease.name}</h1>
      {disease.pathogen && <p className="mt-3 text-sm text-ink/70">{t('diseases.organismLabel')}: {disease.pathogen}</p>}
      <p className="mt-3 text-sm text-ink/60">{t('diseases.reviewedLabel')} {disease.lastReviewed || dataset.reviewedOn}.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => toggleSaveDisease(disease.id)}
          aria-pressed={saved}
          className={saved ? 'btn-primary' : 'btn-secondary'}
        >
          <Bookmark size={16} aria-hidden="true" className={saved ? 'fill-current' : ''} />
          {saved ? t('saved.savedGuide') : t('saved.saveGuide')}
        </button>
        <ReadAloudButton text={speechText} />
        <Link to={`/check?crop=${disease.cropId}`} className="btn-secondary">{t('diseases.checkForCrop')} {crop?.name}</Link>
        <Link to={`/crops/${disease.cropId}`} className="btn-secondary">{t('diseases.cropOverview')}</Link>
      </div>

      <section className="card mt-8 p-6">
        <h2 className="text-2xl">{t('diseases.overview')}</h2>
        <p className="mt-3 leading-relaxed text-ink/80">{disease.description}</p>
      </section>

      <section className="card mt-4 p-6">
        <h2 className="text-2xl">{t('diseases.commonSymptoms')}</h2>
        <ul className="mt-4 space-y-3">
          {symptoms.map((symptom) => (
            <li key={symptom.id}>
              <p className="font-semibold">{symptom.name}</p>
              <p className="text-sm leading-relaxed text-ink/75">{disease.symptomNotes?.[symptom.id] || symptom.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-4 grid gap-4">
        <Block title={t('diseases.causes')} items={disease.causes} />
        <Block title={t('diseases.prevention')} items={disease.prevention} />
        <Block title={t('diseases.management')} items={disease.generalManagement} />
      </div>

      <section className="card mt-4 p-6">
        <h2 className="text-2xl">{t('diseases.sources')}</h2>
        <ul className="mt-4 space-y-3">
          {sources.map((source) => (
            <li key={source.id} className="rounded-2xl bg-mist p-4">
              <a className="inline-flex items-center gap-2 font-semibold text-forest hover:underline" href={source.url} target="_blank" rel="noreferrer">
                {source.title} <ExternalLink size={14} aria-hidden="true" />
              </a>
              <p className="mt-1 text-sm text-ink/70">{source.organization}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-6">
        <Disclaimer />
      </div>
    </div>
  )
}

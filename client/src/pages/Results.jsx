import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Disclaimer from '../components/Disclaimer'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import api from '../services/api'
import { matchDiseases } from '../utils/matching'

const badge = {
  relevant: 'bg-leaf text-forest',
  partial: 'bg-amber-100 text-amber-950',
  'more-info': 'bg-slate-100 text-slate-700'
}

export default function Results() {
  const { dataset } = useData()
  const { t, localizeCrop, localizeSymptom, localizeDisease, localizeRelevance, localizeFormula } = useLanguage()
  const [params] = useSearchParams()
  const cropId = params.get('crop') || ''
  const symptomsParam = params.get('symptoms') || ''
  const [payload, setPayload] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const symptoms = symptomsParam.split(',').filter(Boolean)
    async function run() {
      setLoading(true)
      setError('')
      try {
        const response = await api.post('/api/diseases/search', { cropId, symptoms })
        if (!cancelled) setPayload(response.data.data)
      } catch (err) {
        try {
          if (!cancelled) setPayload(matchDiseases(dataset, cropId, symptoms))
        } catch (localError) {
          if (!cancelled) {
            setPayload(null)
            setError(localError.message || err.message)
          }
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [cropId, symptomsParam, dataset])

  if (loading) {
    return (
      <div className="container-page flex items-center gap-3 py-20 text-forest">
        <Loader2 className="animate-spin" /> {t('results.loading')}
      </div>
    )
  }

  if (error || !payload) {
    return (
      <div className="container-page py-16">
        <h1 className="text-4xl">{t('results.errorTitle')}</h1>
        <p className="mt-3 text-ink/75">{error || t('results.errorFallback')}</p>
        <Link to="/check" className="btn-primary mt-6">{t('results.backToChecker')}</Link>
      </div>
    )
  }

  const displayCrop = localizeCrop(payload.crop)

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{displayCrop?.name} {t('results.resultsEyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('results.heading')}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/75">{localizeFormula(payload.formula)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {payload.selectedSymptoms?.map((symptom) => (
          <span key={symptom.id} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-forest/10">{localizeSymptom(symptom).name}</span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to={`/check?crop=${cropId}&symptoms=${symptomsParam}`} className="btn-secondary">{t('results.changeSelection')}</Link>
      </div>

      {payload.unmatchedSymptoms?.length > 0 && (
        <div className="card mt-6 p-5">
          <h2 className="text-xl">{t('results.unmatchedTitle')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            {payload.unmatchedSymptoms.map((item) => localizeSymptom(item).name).join(', ')} {t('results.unmatchedBody')}
            {payload.unmatchedSymptoms.some((item) => item.id === 'holes-in-leaves') && ` ${t('results.holesNote')}`}
          </p>
        </div>
      )}

      {payload.results.length === 0 ? (
        <div className="card mt-6 p-8">
          <h2 className="text-3xl">{t('results.noMatchTitle')}</h2>
          <p className="mt-3 mb-5 max-w-2xl leading-relaxed text-ink/75">
            {t('results.noMatchBody')}
          </p>
          <Disclaimer compact />
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {payload.results.map((result) => {
            const disease = localizeDisease(result.disease)
            const relevance = localizeRelevance(result.relevance)
            return (
            <article key={result.diseaseId} className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl">{disease.name}</h2>
                  <p className="mt-1 text-sm text-ink/60">{t('results.affectedCrop')}: {displayCrop?.name}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[result.relevance.key]}`}>{relevance.label}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{relevance.explanation}</p>
              <p className="mt-2 text-sm font-semibold text-forest">
                {result.matchCount} / {result.selectedCount} {t('results.documentedOverlap')}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold">{t('results.matchingSymptoms')}</p>
                  <ul className="mt-2 space-y-2 text-sm text-ink/80">
                    {result.matchingSymptoms.map((symptom) => (
                      <li key={symptom.id}>
                        <span className="font-medium">{localizeSymptom(symptom).name}.</span>{' '}
                        {result.disease.symptomNotes?.[symptom.id]}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">{t('results.otherSymptoms')}</p>
                  {result.otherSymptoms.length === 0 ? (
                    <p className="mt-2 text-sm text-ink/60">{t('results.noneBeyond')}</p>
                  ) : (
                    <ul className="mt-2 space-y-1 text-sm text-ink/80">
                      {result.otherSymptoms.map((symptom) => <li key={symptom.id}>{localizeSymptom(symptom).name}</li>)}
                    </ul>
                  )}
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink/75">{disease.description}</p>
              <Link to={`/diseases/${result.diseaseId}`} className="btn-primary mt-4">{t('results.viewDetails')}</Link>
            </article>
            )
          })}
        </div>
      )}
      <div className="mt-8">
        <Disclaimer />
      </div>
    </div>
  )
}

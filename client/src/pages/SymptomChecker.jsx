import { RotateCcw, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

export default function SymptomChecker() {
  const { dataset } = useData()
  const { t, localizeCrop, localizeSymptom } = useLanguage()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [submitting, setSubmitting] = useState(false)

  const defaultCropId = dataset.crops[0]?.id || 'rice'
  const cropId = dataset.crops.some((c) => c.id === params.get('crop')) ? params.get('crop') : defaultCropId
  const selectedCrop = dataset.crops.find((item) => item.id === cropId) || dataset.crops[0]

  const cropSymptoms = useMemo(() => {
    const allowed = new Set(selectedCrop?.commonSymptoms || [])
    return dataset.symptoms.filter((s) => s.cropId === cropId || allowed.has(s.id))
  }, [dataset.symptoms, selectedCrop, cropId])

  const cropSymptomIds = useMemo(() => new Set(cropSymptoms.map((s) => s.id)), [cropSymptoms])
  const selected = useMemo(
    () => (params.get('symptoms') || '').split(',').filter((id) => cropSymptomIds.has(id)),
    [params, cropSymptomIds]
  )
  const selectedSymptoms = useMemo(
    () => selected.map((id) => cropSymptoms.find((s) => s.id === id)).filter(Boolean),
    [selected, cropSymptoms]
  )

  function setCrop(nextCrop) {
    const targetCrop = dataset.crops.find((c) => c.id === nextCrop)
    const allowed = new Set(targetCrop?.commonSymptoms || [])
    const validForNext = selected.filter((id) => allowed.has(id))
    const next = new URLSearchParams(params)
    next.set('crop', nextCrop)
    if (validForNext.length) next.set('symptoms', validForNext.join(','))
    else next.delete('symptoms')
    setParams(next)
  }

  function toggle(symptomId) {
    const nextIds = selected.includes(symptomId)
      ? selected.filter((id) => id !== symptomId)
      : [...selected, symptomId]
    const next = new URLSearchParams(params)
    next.set('crop', cropId)
    if (nextIds.length) next.set('symptoms', nextIds.join(','))
    else next.delete('symptoms')
    setParams(next)
  }

  function clearSymptoms() {
    const next = new URLSearchParams(params)
    next.set('crop', cropId)
    next.delete('symptoms')
    setParams(next)
  }

  function resetAll() {
    setParams(new URLSearchParams())
  }

  function find() {
    if (!selected.length || submitting) return
    setSubmitting(true)
    navigate(`/results?crop=${cropId}&symptoms=${selected.join(',')}`)
  }

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{t('checker.eyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('checker.heading')}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">{t('checker.subtitle')}</p>

      <section className="mt-8">
        <h2 className="text-2xl">{t('checker.step1')}</h2>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {dataset.crops.map((crop) => (
            <button
              key={crop.id}
              type="button"
              onClick={() => setCrop(crop.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${crop.id === cropId ? 'bg-forest text-white' : 'bg-white text-ink ring-1 ring-forest/10 hover:bg-leaf'}`}
              aria-pressed={crop.id === cropId}
            >
              {localizeCrop(crop).name}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl">{t('checker.step2')}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {cropSymptoms.map((rawSymptom) => {
            const symptom = localizeSymptom(rawSymptom)
            const active = selected.includes(symptom.id)
            return (
              <button
                key={symptom.id}
                type="button"
                onClick={() => toggle(symptom.id)}
                aria-pressed={active}
                className={`rounded-3xl border p-4 text-left transition ${active ? 'border-forest bg-leaf shadow-card' : 'border-forest/10 bg-white hover:border-forest/30'}`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{symptom.name}</span>
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${active ? 'bg-forest text-white' : 'bg-mist text-transparent'}`}>✓</span>
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/70">{symptom.description}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="card mt-8 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl">{t('checker.reviewHeading')}</h2>
          <span className="rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-forest">
            {localizeCrop(selectedCrop)?.name} · {selected.length} {t('checker.selectedCount')}
          </span>
        </div>
        {selectedSymptoms.length === 0 ? (
          <p className="mt-3 text-sm text-ink/70">{t('checker.reviewEmpty')}</p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedSymptoms.map((rawSymptom) => {
              const symptom = localizeSymptom(rawSymptom)
              return (
              <button
                key={symptom.id}
                type="button"
                onClick={() => toggle(symptom.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-forest-deep ring-1 ring-forest/15 hover:bg-leaf"
              >
                {symptom.name}
                <X size={14} aria-hidden="true" />
              </button>
              )
            })}
          </div>
        )}
      </section>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!selected.length || submitting}
          onClick={find}
        >
          {submitting ? t('checker.submitting') : t('checker.findBtn')}
        </button>
        {selected.length > 0 && (
          <button type="button" className="btn-secondary" onClick={clearSymptoms}>
            {t('checker.clearSelection')}
          </button>
        )}
        {(selected.length > 0 || cropId !== defaultCropId) && (
          <button type="button" className="btn-secondary" onClick={resetAll}>
            <RotateCcw size={15} aria-hidden="true" /> {t('checker.resetAll')}
          </button>
        )}
        <p className="text-sm text-ink/70">
          {selected.length ? `${selected.length} ${t('checker.selectedCount')}` : t('checker.selectAtLeastOne')}
        </p>
        <Link to={`/crops/${cropId}`} className="text-sm font-semibold text-forest hover:underline">
          {t('checker.cropOverview')}
        </Link>
      </div>
    </div>
  )
}

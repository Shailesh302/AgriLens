import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import CropArt from '../components/CropArt'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { useSaved } from '../context/SavedContext'

export default function CropDetail() {
  const { id } = useParams()
  const { dataset } = useData()
  const { t, localizeCrop, localizeSymptom, localizeDisease } = useLanguage()
  const { recordCropView } = useSaved()
  const rawCrop = dataset.crops.find((item) => item.id === id)
  const crop = localizeCrop(rawCrop)

  useEffect(() => {
    if (crop?.id) recordCropView(crop.id)
  }, [crop?.id, recordCropView])

  if (!crop) {
    return (
      <div className="container-page py-16">
        <h1 className="text-4xl">{t('crops.notFound')}</h1>
        <Link to="/crops" className="btn-primary mt-6">{t('crops.backToCrops')}</Link>
      </div>
    )
  }
  const diseases = dataset.diseases.filter((item) => item.cropId === crop.id).map(localizeDisease)
  const symptoms = crop.commonSymptoms
    .map((symptomId) => dataset.symptoms.find((item) => item.id === symptomId))
    .filter(Boolean)
    .map(localizeSymptom)

  return (
    <div className="container-page py-10">
      <CropArt cropId={crop.id} cropName={crop.name} className="h-64 rounded-3xl sm:h-80" />
      <p className="mt-6 text-sm uppercase tracking-wide text-forest">{crop.scientificName}</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">{crop.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">{crop.description}</p>
      <Link to={`/check?crop=${crop.id}`} className="btn-primary mt-6">{t('crops.checkBtn')} <ArrowRight size={16} /></Link>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-2xl">{t('crops.commonSymptoms')}</h2>
          <ul className="mt-4 space-y-3">
            {symptoms.map((symptom) => (
              <li key={symptom.id}>
                <p className="font-semibold">{symptom.name}</p>
                <p className="text-sm leading-relaxed text-ink/70">{symptom.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-6">
          <h2 className="text-2xl">{t('crops.diseasesHeading')}</h2>
          <ul className="mt-4 space-y-3">
            {diseases.map((disease) => (
              <li key={disease.id} className="rounded-2xl bg-mist p-4">
                <Link to={`/diseases/${disease.id}`} className="font-semibold text-forest hover:underline">{disease.name}</Link>
                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ink/70">{disease.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import CropArt from './CropArt'

export default function CropCard({ crop }) {
  const { t, localizeCrop } = useLanguage()
  const display = localizeCrop(crop)
  return (
    <article className="card group overflow-hidden hover:-translate-y-1 hover:shadow-card">
      <CropArt cropId={crop.id} cropName={display.name} className="h-44" />
      <div className="p-5">
        <p className="text-xs uppercase tracking-wide text-forest/70">{display.scientificName}</p>
        <h3 className="mt-1 text-2xl">{display.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{display.description}</p>
        <Link to={`/crops/${crop.id}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
          {t('crops.explore')} <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

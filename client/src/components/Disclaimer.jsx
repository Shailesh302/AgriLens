import { useLanguage } from '../context/LanguageContext'

export const DISCLAIMER = 'AgriLens provides educational agricultural information based on selected crop symptoms. Its results are not a definitive diagnosis. Crop symptoms may have multiple causes. Consult a qualified agricultural expert or local agricultural extension service before taking significant crop-management decisions.'

export default function Disclaimer({ compact = false }) {
  const { t } = useLanguage()
  return (
    <aside className={`rounded-3xl border border-amber-200 bg-amber-50 text-ink ${compact ? 'p-4 text-sm' : 'p-5'}`}>
      <p className="font-semibold text-amber-950">{t('disclaimer.title')}</p>
      <p className={`mt-2 leading-relaxed text-amber-950/90 ${compact ? '' : 'text-sm sm:text-base'}`}>{t('disclaimer.body')}</p>
    </aside>
  )
}

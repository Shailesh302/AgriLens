import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="container-page py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-4xl">{t('notFound.heading')}</h1>
      <Link to="/" className="btn-primary mt-6">{t('notFound.cta')}</Link>
    </div>
  )
}

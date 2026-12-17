import { Loader2, Send } from 'lucide-react'
import { useState } from 'react'
import Disclaimer from '../components/Disclaimer'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import api from '../services/api'
import { answerLocally } from '../utils/assistantFallback'

export default function Assistant() {
  const { dataset, assistantMode, apiOnline } = useData()
  const { lang, t, localizeCrop, assistantPrompts } = useLanguage()
  const [cropId, setCropId] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function ask(text) {
    const question = (text ?? message).trim()
    if (!question || loading) return
    setMessage('')
    setError('')
    setMessages((current) => [...current, { role: 'user', text: question }])
    setLoading(true)
    try {
      if (!apiOnline) {
        const local = answerLocally(dataset, { message: question, cropId: cropId || undefined })
        setMessages((current) => [...current, { role: 'assistant', text: local.reply, notice: local.notice, provider: local.provider }])
      } else {
        const response = await api.post('/api/assistant', { message: question, cropId: cropId || undefined, lang })
        const data = response.data.data
        setMessages((current) => [...current, { role: 'assistant', text: data.reply, notice: data.notice, provider: data.provider }])
      }
    } catch (err) {
      if (err.response?.status === 400) {
        setError(err.response?.data?.message || t('assistant.errorCheck'))
      } else {
        const local = answerLocally(dataset, { message: question, cropId: cropId || undefined })
        setMessages((current) => [...current, { role: 'assistant', text: local.reply, notice: local.notice, provider: local.provider }])
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-page py-10">
      <p className="eyebrow">{t('assistant.eyebrow')}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t('assistant.heading')}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        {t('assistant.subtitle')}
        {assistantMode === 'fallback' && ` ${t('assistant.fallbackNote')}`}
      </p>
      <label className="mt-6 block text-sm font-semibold">
        {t('assistant.cropFocus')}
        <select value={cropId} onChange={(event) => setCropId(event.target.value)} className="mt-2 block w-full max-w-xs rounded-2xl border border-forest/10 bg-white px-3 py-3 text-sm">
          <option value="">{t('assistant.anyCrop')}</option>
          {dataset.crops.map((crop) => <option key={crop.id} value={crop.id}>{localizeCrop(crop).name}</option>)}
        </select>
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        {assistantPrompts.map((prompt) => (
          <button key={prompt} type="button" className="rounded-full bg-white px-3 py-2 text-left text-sm ring-1 ring-forest/10 hover:bg-leaf" onClick={() => ask(prompt)}>{prompt}</button>
        ))}
      </div>
      <div className="card mt-6 min-h-64 space-y-4 p-4 sm:p-6">
        {messages.length === 0 && <p className="text-sm text-ink/60">{t('assistant.emptyPrompt')}</p>}
        {messages.map((item, index) => (
          <article key={`${item.role}-${index}`} className={`max-w-3xl rounded-3xl px-4 py-3 text-sm leading-relaxed ${item.role === 'user' ? 'ml-auto bg-forest text-white' : 'bg-mist text-ink'}`}>
            {item.notice && <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-forest">{item.notice}</p>}
            <p className="whitespace-pre-wrap">{item.text}</p>
          </article>
        ))}
        {loading && <p className="flex items-center gap-2 text-sm text-forest"><Loader2 className="animate-spin" size={16} /> {t('assistant.searching')}</p>}
        {error && <p className="text-sm text-red-800">{error}</p>}
      </div>
      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(event) => { event.preventDefault(); ask() }}>
        <label className="sr-only" htmlFor="question">{t('assistant.placeholder')}</label>
        <input id="question" value={message} onChange={(event) => setMessage(event.target.value)} placeholder={t('assistant.placeholder')} className="flex-1 rounded-full border border-forest/10 bg-white px-4 py-3 text-sm outline-none" />
        <button className="btn-primary" type="submit" disabled={loading || !message.trim()}><Send size={16} /> {t('assistant.send')}</button>
      </form>
      <div className="mt-8"><Disclaimer /></div>
    </div>
  )
}

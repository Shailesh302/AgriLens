import { Square, Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function ReadAloudButton({ text, label, stopLabel }) {
  const { lang, t } = useLanguage()
  const [speaking, setSpeaking] = useState(false)
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel()
      }
    }
  }, [supported, text])

  if (!supported) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-mist px-4 py-2 text-xs font-medium text-ink/60">
        {t('tts.unsupported')}
      </span>
    )
  }

  function toggleSpeech() {
    if (speaking) {
      window.speechSynthesis.cancel()
      setSpeaking(false)
      return
    }
    const clean = String(text || '').trim()
    if (!clean) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN'
    utterance.rate = 0.96
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <button
      type="button"
      onClick={toggleSpeech}
      aria-pressed={speaking}
      className={`btn-secondary ${speaking ? 'border-forest bg-leaf text-forest' : ''}`}
    >
      {speaking ? <Square size={15} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
      {speaking ? (stopLabel || t('tts.stop')) : (label || t('tts.listen'))}
    </button>
  )
}

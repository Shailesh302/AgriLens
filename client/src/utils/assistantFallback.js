import { DISCLAIMER } from '../components/Disclaimer'

const DOSAGE_REQUEST = /\b(dosage|dosages|dose|doses|ml\/l|g\/l|grams? per|kg\/ha|pesticide|fungicide rate|insecticide rate|how much (to )?(spray|apply)|carbendazim|mancozeb|streptocycline)\b/i

function symptomName(dataset, id) {
  return dataset.symptoms.find((item) => item.id === id)?.name || id
}

/**
 * Mirrors server/services/assistant.js localAnswer so the assistant stays
 * functional using the local JSON dataset even when the backend API is offline.
 */
export function answerLocally(dataset, { message, cropId }) {
  const text = String(message || '').trim()
  if (!text) {
    return {
      provider: 'local',
      notice: 'Offline dataset mode. Enter a question to search the local AgriLens records.',
      reply: DISCLAIMER
    }
  }

  if (DOSAGE_REQUEST.test(text)) {
    return {
      provider: 'local',
      notice: 'Offline dataset mode. Dosage guidance is intentionally omitted.',
      reply: `AgriLens does not provide pesticide, fungicide, or fertiliser dosages. Some linked institutional pages discuss sprays. Read those pages and confirm any product with a local agricultural officer before use.\n\n${DISCLAIMER}`
    }
  }

  const lowered = text.toLowerCase()
  const crops = dataset.crops.filter((crop) => lowered.includes(crop.name.toLowerCase()) || crop.id === cropId)
  const pool = dataset.diseases.filter((disease) => {
    if (crops.length && !crops.some((crop) => crop.id === disease.cropId)) return false
    return true
  })

  const scored = pool
    .map((disease) => {
      const crop = dataset.crops.find((item) => item.id === disease.cropId)
      const haystack = [
        disease.name,
        disease.pathogen,
        crop?.name,
        ...disease.symptoms.map((id) => symptomName(dataset, id)),
        disease.description
      ].join(' ').toLowerCase()
      let score = 0
      const words = lowered.split(/[^a-z0-9]+/).filter((word) => word.length > 3)
      for (const word of words) {
        if (haystack.includes(word)) score += 1
      }
      if (lowered.includes(disease.name.toLowerCase())) score += 5
      return { disease, crop, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  if (scored.length === 0) {
    return {
      provider: 'local',
      notice: 'Offline dataset mode. Answering from the bundled AgriLens dataset.',
      reply: `I could not find a matching crop or disease record in the AgriLens dataset for that question. I will not fill the gap with outside facts.\n\nYou can browse the crop explorer, symptom checker, and disease library. If the crop is declining, contact a local agricultural extension officer.\n\n${DISCLAIMER}`
    }
  }

  const blocks = scored.map(({ disease, crop }) => {
    const symptoms = disease.symptoms.map((id) => symptomName(dataset, id)).join(', ')
    const prevention = disease.prevention?.[0] || 'See the disease page for the sourced notes.'
    return `${disease.name} on ${crop?.name || disease.cropId}\nDocumented symptom categories: ${symptoms}.\n${disease.description}\nGuidance from the dataset: ${prevention}`
  })

  return {
    provider: 'local',
    notice: 'Offline dataset mode. Answering from the bundled AgriLens dataset.',
    reply: `${blocks.join('\n\n')}\n\nThis is educational information from the AgriLens records, not a diagnosis. A higher place in this list only means the wording of your question overlapped those records.\n\n${DISCLAIMER}`
  }
}

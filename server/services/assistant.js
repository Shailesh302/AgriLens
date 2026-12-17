import { getDataset } from './store.js'

const DISCLAIMER = 'AgriLens provides educational agricultural information based on selected crop symptoms. Its results are not a definitive diagnosis. Crop symptoms may have multiple causes. Consult a qualified agricultural expert or local agricultural extension service before taking significant crop-management decisions.'

const DOSAGE_REQUEST = /\b(dosage|dosages|dose|doses|ml\/l|g\/l|grams? per|kg\/ha|pesticide|fungicide rate|insecticide rate|how much (to )?(spray|apply)|carbendazim|mancozeb|streptocycline)\b/i

function symptomName(dataset, id) {
  return dataset.symptoms.find((item) => item.id === id)?.name || id
}

function localAnswer(message, cropId, dataset) {
  const lowered = message.toLowerCase()
  const crops = dataset.crops.filter((crop) => lowered.includes(crop.name.toLowerCase()) || crop.id === cropId)
  const pool = dataset.diseases.filter((disease) => {
    if (crops.length && !crops.some((crop) => crop.id === disease.cropId)) return false
    return true
  })

  const scored = pool.map((disease) => {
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
  }).filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  if (scored.length === 0) {
    return `I could not find a matching crop or disease record in the AgriLens dataset for that question. I will not fill the gap with outside facts.\n\nYou can browse the crop explorer, symptom checker, and disease library. If the crop is declining, contact a local agricultural extension officer.\n\n${DISCLAIMER}`
  }

  const blocks = scored.map(({ disease, crop }) => {
    const symptoms = disease.symptoms.map((id) => symptomName(dataset, id)).join(', ')
    const prevention = disease.prevention[0] || 'See the disease page for the sourced notes.'
    return `${disease.name} on ${crop?.name || disease.cropId}\nDocumented symptom categories: ${symptoms}.\n${disease.description}\nGuidance from the dataset: ${prevention}`
  })

  return `${blocks.join('\n\n')}\n\nThis is educational information from the AgriLens records, not a diagnosis. A higher place in this list only means the wording of your question overlapped those records.\n\n${DISCLAIMER}`
}

async function askGemini(message, cropId, lang, dataset, apiKey) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
  const languageNote = lang === 'hi' ? 'Respond in Hindi (Devanagari) using plain, farmer-friendly language.' : lang === 'mr' ? 'Respond in Marathi (Devanagari) using plain, farmer-friendly language.' : 'Answer in plain English for farmers and learners.'
  const context = {
    reviewedOn: dataset.reviewedOn,
    crops: dataset.crops,
    symptoms: dataset.symptoms,
    diseases: dataset.diseases.map((disease) => ({
      id: disease.id,
      name: disease.name,
      cropId: disease.cropId,
      pathogen: disease.pathogen,
      description: disease.description,
      symptoms: disease.symptoms,
      symptomNotes: disease.symptomNotes,
      causes: disease.causes,
      prevention: disease.prevention,
      generalManagement: disease.generalManagement,
      sources: disease.sources,
      lastReviewed: disease.lastReviewed
    })),
    sources: dataset.sources
  }
  const system = `You are the AgriLens crop assistant. ${languageNote}
Rules:
- Use only the JSON dataset in this prompt. If it does not contain the fact, say the information is not in the AgriLens dataset.
- Never claim a definitive diagnosis.
- Never invent agricultural facts, pathogen biology, yields, or references.
- Never provide pesticide, fungicide, or fertiliser dosages or product rates.
- Do not contradict the dataset.
- Call results educational symptom information, not probabilities.
- Encourage a qualified agricultural expert or local extension service for management decisions.
- If a crop focus is provided, prefer that crop.
Dataset JSON:
${JSON.stringify(context)}`

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: cropId ? `Crop focus: ${cropId}\n\n${message}` : message }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 900 }
      })
    }
  )
  if (!response.ok) {
    const detail = await response.text()
    throw new Error(`Gemini HTTP ${response.status}: ${detail.slice(0, 180)}`)
  }
  const payload = await response.json()
  const text = payload.candidates?.[0]?.content?.parts?.map((part) => part.text).join('\n').trim()
  if (!text) throw new Error('Gemini returned an empty answer')
  return `${text}\n\n${DISCLAIMER}`
}

export async function answerQuestion({ message, cropId, lang = 'en' }) {
  const dataset = getDataset()
  const text = String(message || '').trim()
  if (!text) {
    const error = new Error('Enter a question')
    error.status = 400
    throw error
  }
  if (text.length > 2000) {
    const error = new Error('Keep the question under 2000 characters')
    error.status = 400
    throw error
  }
  if (cropId && !dataset.crops.some((crop) => crop.id === cropId)) {
    const error = new Error('Unknown crop')
    error.status = 400
    throw error
  }
  if (DOSAGE_REQUEST.test(text)) {
    return {
      provider: 'fallback',
      reply: `AgriLens does not provide pesticide, fungicide, or fertiliser dosages. Some linked institutional pages discuss sprays. Read those pages and confirm any product with a local agricultural officer before use.\n\n${DISCLAIMER}`
    }
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey || apiKey === 'your_actual_api_key') {
    return {
      provider: 'fallback',
      notice: 'Gemini API key is not configured on the server. Answering from the AgriLens dataset only.',
      reply: localAnswer(text, cropId, dataset)
    }
  }
  try {
    const reply = await askGemini(text, cropId, lang, dataset, apiKey)
    return { provider: 'gemini', reply }
  } catch (error) {
    console.error(error.message)
    const isAuthError = /HTTP (400|401|403)/.test(error.message)
    return {
      provider: 'fallback',
      notice: isAuthError
        ? 'The configured Gemini API key appears invalid or unauthorized. Answering from the AgriLens dataset only.'
        : 'The Gemini service did not respond. Answering from the AgriLens dataset only.',
      reply: localAnswer(text, cropId, dataset)
    }
  }
}

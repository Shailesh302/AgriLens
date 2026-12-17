import { answerQuestion } from '../services/assistant.js'
import { matchDiseases } from '../services/matching.js'
import { getDataset, getMode } from '../services/store.js'

function ok(res, data, extra = {}) {
  res.json({ success: true, mode: getMode(), data, ...extra })
}

export function health(_req, res) {
  const dataset = getDataset()
  ok(res, {
    status: 'ok',
    mode: getMode(),
    assistant: process.env.GEMINI_API_KEY ? 'gemini' : 'fallback',
    reviewedOn: dataset.reviewedOn,
    counts: {
      crops: dataset.crops.length,
      symptoms: dataset.symptoms.length,
      diseases: dataset.diseases.length,
      sources: dataset.sources.length
    }
  })
}

export function listCrops(_req, res) {
  ok(res, getDataset().crops)
}

export function getCrop(req, res) {
  const crop = getDataset().crops.find((item) => item.id === req.params.id)
  if (!crop) {
    res.status(404).json({ success: false, message: 'Crop not found' })
    return
  }
  const diseases = getDataset().diseases.filter((item) => item.cropId === crop.id)
  ok(res, { ...crop, diseases })
}

export function listSymptoms(_req, res) {
  ok(res, getDataset().symptoms)
}

export function listDiseases(req, res) {
  const { cropId, q } = req.query
  let diseases = getDataset().diseases
  if (cropId) diseases = diseases.filter((item) => item.cropId === cropId)
  if (q) {
    const query = String(q).toLowerCase()
    diseases = diseases.filter((item) =>
      item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
    )
  }
  ok(res, diseases)
}

export function getDisease(req, res) {
  const disease = getDataset().diseases.find((item) => item.id === req.params.id)
  if (!disease) {
    res.status(404).json({ success: false, message: 'Disease not found' })
    return
  }
  const dataset = getDataset()
  const sources = dataset.sources.filter((source) => disease.sources.includes(source.id))
  const crop = dataset.crops.find((item) => item.id === disease.cropId) || null
  ok(res, { ...disease, crop, sourceRecords: sources })
}

export function searchDiseases(req, res) {
  const cropId = req.body?.cropId
  const symptoms = req.body?.symptoms
  if (!cropId || typeof cropId !== 'string') {
    res.status(400).json({ success: false, message: 'cropId is required' })
    return
  }
  if (!Array.isArray(symptoms)) {
    res.status(400).json({ success: false, message: 'symptoms must be an array' })
    return
  }
  const match = matchDiseases(getDataset(), cropId, symptoms)
  const dataset = getDataset()
  const nameOf = (id) => dataset.symptoms.find((item) => item.id === id)
  ok(res, {
    ...match,
    crop: dataset.crops.find((item) => item.id === cropId),
    selectedSymptoms: match.selectedSymptomIds.map(nameOf),
    unmatchedSymptoms: match.unmatchedSymptomIds.map(nameOf),
    results: match.results.map((result) => ({
      ...result,
      disease: dataset.diseases.find((item) => item.id === result.diseaseId),
      matchingSymptoms: result.matchingSymptomIds.map(nameOf),
      otherSymptoms: result.otherSymptomIds.map(nameOf)
    }))
  })
}

export function listSources(_req, res) {
  ok(res, getDataset().sources)
}

export async function assistant(req, res) {
  const result = await answerQuestion({
    message: req.body?.message,
    cropId: req.body?.cropId || null,
    lang: req.body?.lang || 'en'
  })
  ok(res, result)
}

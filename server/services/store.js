import fs from 'fs'
import { Crop, Disease, Symptom, Source } from '../models/index.js'

const raw = JSON.parse(fs.readFileSync(new URL('../data/dataset.json', import.meta.url), 'utf8'))

const state = {
  mode: 'demo',
  reviewedOn: raw.reviewedOn,
  crops: raw.crops,
  symptoms: raw.symptoms,
  diseases: raw.diseases,
  sources: raw.sources
}

function withoutId(record) {
  const { id, ...rest } = record
  return { _id: id, ...rest }
}

function withId(doc) {
  const object = doc.toObject({ flattenMaps: true })
  const { _id, ...rest } = object
  if (rest.symptomNotes instanceof Map) {
    rest.symptomNotes = Object.fromEntries(rest.symptomNotes)
  }
  return { id: _id, ...rest }
}

export function getDataset() {
  return state
}

export function getMode() {
  return state.mode
}

export async function seedIfEmpty() {
  const cropCount = await Crop.countDocuments()
  if (cropCount > 0) return false
  await Crop.insertMany(state.crops.map(withoutId))
  await Symptom.insertMany(state.symptoms.map(withoutId))
  await Disease.insertMany(state.diseases.map(withoutId))
  await Source.insertMany(state.sources.map(withoutId))
  return true
}

export async function hydrateFromDatabase() {
  const [crops, symptoms, diseases, sources] = await Promise.all([
    Crop.find().lean(),
    Symptom.find().lean(),
    Disease.find().lean(),
    Source.find().lean()
  ])
  if (!crops.length || !diseases.length) return
  const map = (docs) => docs.map((doc) => {
    const { _id, ...rest } = doc
    return { id: _id, ...rest }
  })
  state.crops = map(crops)
  state.symptoms = map(symptoms)
  state.diseases = map(diseases)
  state.sources = map(sources)
  state.mode = 'database'
}

export function activateDemoMode() {
  state.mode = 'demo'
  state.crops = raw.crops
  state.symptoms = raw.symptoms
  state.diseases = raw.diseases
  state.sources = raw.sources
}

void withId

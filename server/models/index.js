import mongoose from 'mongoose'

const cropSchema = new mongoose.Schema({
  _id: String,
  name: { type: String, required: true },
  scientificName: String,
  description: { type: String, required: true },
  commonSymptoms: [String]
}, { versionKey: false })

const symptomSchema = new mongoose.Schema({
  _id: String,
  cropId: { type: String, index: true },
  name: { type: String, required: true },
  description: { type: String, required: true }
}, { versionKey: false })

const diseaseSchema = new mongoose.Schema({
  _id: String,
  name: { type: String, required: true },
  cropId: { type: String, required: true, index: true },
  pathogen: String,
  description: { type: String, required: true },
  symptoms: [String],
  symptomNotes: { type: Object, default: {} },
  causes: [String],
  prevention: [String],
  generalManagement: [String],
  sources: [String],
  lastReviewed: String
}, { versionKey: false })

const sourceSchema = new mongoose.Schema({
  _id: String,
  title: { type: String, required: true },
  organization: { type: String, required: true },
  url: { type: String, required: true },
  publicationDate: String,
  lastReviewed: String
}, { versionKey: false })

export const Crop = mongoose.models.Crop || mongoose.model('Crop', cropSchema)
export const Symptom = mongoose.models.Symptom || mongoose.model('Symptom', symptomSchema)
export const Disease = mongoose.models.Disease || mongoose.model('Disease', diseaseSchema)
export const Source = mongoose.models.Source || mongoose.model('Source', sourceSchema)

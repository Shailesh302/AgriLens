import mongoose from 'mongoose'
import { activateDemoMode, hydrateFromDatabase, seedIfEmpty } from '../services/store.js'

export async function connectDatabase() {
  const uri = process.env.MONGO_URI
  if (!uri) {
    activateDemoMode()
    console.log('Demo mode: MONGO_URI is not set. Using the local JSON dataset.')
    return
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
    const seeded = await seedIfEmpty()
    await hydrateFromDatabase()
    console.log(seeded ? 'MongoDB connected and seeded from local JSON.' : 'MongoDB connected.')
  } catch (error) {
    activateDemoMode()
    console.error(`MongoDB unavailable (${error.message}). Using the local JSON dataset.`)
  }
}

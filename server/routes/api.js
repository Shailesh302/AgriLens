import { Router } from 'express'
import {
  assistant,
  getCrop,
  getDisease,
  health,
  listCrops,
  listDiseases,
  listSources,
  listSymptoms,
  searchDiseases
} from '../controllers/apiController.js'
import { asyncHandler } from '../middleware/errors.js'

const router = Router()

router.get('/health', health)
router.get('/crops', listCrops)
router.get('/crops/:id', getCrop)
router.get('/symptoms', listSymptoms)
router.get('/diseases', listDiseases)
router.get('/diseases/:id', getDisease)
router.post('/diseases/search', searchDiseases)
router.post('/assistant', asyncHandler(assistant))
router.get('/sources', listSources)

export default router

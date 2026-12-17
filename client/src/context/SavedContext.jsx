import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'agrilens-library-state-v1'
const MAX_RECENT = 6

function readInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { savedDiseases: [], recentCrops: [], recentDiseases: [] }
    const parsed = JSON.parse(raw)
    return {
      savedDiseases: Array.isArray(parsed.savedDiseases) ? parsed.savedDiseases : [],
      recentCrops: Array.isArray(parsed.recentCrops) ? parsed.recentCrops : [],
      recentDiseases: Array.isArray(parsed.recentDiseases) ? parsed.recentDiseases : []
    }
  } catch {
    return { savedDiseases: [], recentCrops: [], recentDiseases: [] }
  }
}

const SavedContext = createContext(null)

export function SavedProvider({ children }) {
  const [state, setState] = useState(readInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota or privacy mode errors
    }
  }, [state])

  const toggleSaveDisease = useCallback((diseaseId) => {
    if (!diseaseId) return
    setState((prev) => {
      const exists = prev.savedDiseases.includes(diseaseId)
      const savedDiseases = exists
        ? prev.savedDiseases.filter((id) => id !== diseaseId)
        : [diseaseId, ...prev.savedDiseases]
      return { ...prev, savedDiseases }
    })
  }, [])

  const isDiseaseSaved = useCallback(
    (diseaseId) => state.savedDiseases.includes(diseaseId),
    [state.savedDiseases]
  )

  const recordCropView = useCallback((cropId) => {
    if (!cropId) return
    setState((prev) => {
      if (prev.recentCrops[0] === cropId) return prev
      const recentCrops = [cropId, ...prev.recentCrops.filter((id) => id !== cropId)].slice(0, MAX_RECENT)
      return { ...prev, recentCrops }
    })
  }, [])

  const recordDiseaseView = useCallback((diseaseId) => {
    if (!diseaseId) return
    setState((prev) => {
      if (prev.recentDiseases[0] === diseaseId) return prev
      const recentDiseases = [diseaseId, ...prev.recentDiseases.filter((id) => id !== diseaseId)].slice(0, MAX_RECENT)
      return { ...prev, recentDiseases }
    })
  }, [])

  const clearHistory = useCallback(() => {
    setState((prev) => ({ ...prev, recentCrops: [], recentDiseases: [] }))
  }, [])

  const value = useMemo(
    () => ({
      savedDiseases: state.savedDiseases,
      recentCrops: state.recentCrops,
      recentDiseases: state.recentDiseases,
      toggleSaveDisease,
      isDiseaseSaved,
      recordCropView,
      recordDiseaseView,
      clearHistory
    }),
    [state, toggleSaveDisease, isDiseaseSaved, recordCropView, recordDiseaseView, clearHistory]
  )

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}

export function useSaved() {
  const context = useContext(SavedContext)
  if (!context) throw new Error('useSaved must be used within SavedProvider')
  return context
}

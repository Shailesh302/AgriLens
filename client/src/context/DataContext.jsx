import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import localDataset from '../data/dataset.json'
import api from '../services/api'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [dataset, setDataset] = useState(localDataset)
  const [mode, setMode] = useState('local')
  const [assistantMode, setAssistantMode] = useState('fallback')
  const [apiOnline, setApiOnline] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [health, crops, symptoms, diseases, sources] = await Promise.all([
          api.get('/api/health'),
          api.get('/api/crops'),
          api.get('/api/symptoms'),
          api.get('/api/diseases'),
          api.get('/api/sources')
        ])
        if (cancelled) return
        setDataset({
          reviewedOn: health.data.data.reviewedOn || localDataset.reviewedOn,
          crops: crops.data.data,
          symptoms: symptoms.data.data,
          diseases: diseases.data.data,
          sources: sources.data.data
        })
        setMode(health.data.data.mode || 'demo')
        setAssistantMode(health.data.data.assistant || 'fallback')
        setApiOnline(true)
      } catch {
        if (!cancelled) {
          setDataset(localDataset)
          setMode('local')
          setApiOnline(false)
        }
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(
    () => ({ dataset, mode, assistantMode, apiOnline }),
    [dataset, mode, assistantMode, apiOnline]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) throw new Error('useData must be used within DataProvider')
  return context
}

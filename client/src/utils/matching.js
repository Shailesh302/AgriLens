export function relevanceFor(selectedCount, matchCount) {
  const ratio = matchCount / selectedCount
  if (selectedCount < 2) {
    return {
      key: 'more-info',
      label: 'More Information Needed',
      explanation: 'Only one symptom was selected. Several diseases can share a single symptom, so this overlap is not enough to narrow the information.'
    }
  }
  if (ratio >= 0.6) {
    return {
      key: 'relevant',
      label: 'Relevant Symptom Match',
      explanation: 'Most of the symptoms you selected are documented for this disease. This is a symptom overlap, not a diagnosis.'
    }
  }
  if (ratio >= 0.34) {
    return {
      key: 'partial',
      label: 'Partial Symptom Match',
      explanation: 'Some of the symptoms you selected are documented for this disease. Other causes remain possible.'
    }
  }
  return {
    key: 'more-info',
    label: 'More Information Needed',
    explanation: 'Only a small share of the selected symptoms are documented for this disease.'
  }
}

export function matchDiseases(dataset, cropId, symptomIds) {
  const selected = [...new Set((symptomIds || []).map((id) => String(id).trim()).filter(Boolean))]
  const crop = dataset.crops.find((item) => item.id === cropId)
  if (!crop) {
    const error = new Error('Crop not found')
    error.status = 404
    throw error
  }
  if (selected.length === 0) {
    const error = new Error('Select at least one symptom')
    error.status = 400
    throw error
  }
  const cropSymptomIds = new Set(
    crop.commonSymptoms?.length
      ? crop.commonSymptoms
      : dataset.symptoms.filter((item) => item.cropId === cropId).map((item) => item.id)
  )
  const known = new Set(dataset.symptoms.map((item) => item.id))
  const unknown = selected.filter((id) => !known.has(id) || !cropSymptomIds.has(id))
  if (unknown.length) {
    const error = new Error(`Symptoms not documented for ${crop.name}: ${unknown.join(', ')}`)
    error.status = 400
    throw error
  }

  const nameOf = (id) => dataset.symptoms.find((item) => item.id === id)
  const results = []
  for (const disease of dataset.diseases) {
    if (disease.cropId !== cropId) continue
    const documented = new Set(disease.symptoms)
    const matchingSymptomIds = selected.filter((id) => documented.has(id))
    if (matchingSymptomIds.length === 0) continue
    const otherSymptomIds = disease.symptoms.filter((id) => !selected.includes(id))
    const ratio = matchingSymptomIds.length / selected.length
    results.push({
      diseaseId: disease.id,
      disease,
      matchingSymptomIds,
      otherSymptomIds,
      matchingSymptoms: matchingSymptomIds.map(nameOf),
      otherSymptoms: otherSymptomIds.map(nameOf),
      selectedCount: selected.length,
      matchCount: matchingSymptomIds.length,
      overlapRatio: Math.round(ratio * 100) / 100,
      relevance: relevanceFor(selected.length, matchingSymptomIds.length)
    })
  }

  results.sort((a, b) => {
    if (b.overlapRatio !== a.overlapRatio) return b.overlapRatio - a.overlapRatio
    if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount
    return a.disease.name.localeCompare(b.disease.name)
  })

  const matchedSomewhere = new Set(results.flatMap((item) => item.matchingSymptomIds))
  const unmatchedSymptomIds = selected.filter((id) => !matchedSomewhere.has(id))
  return {
    cropId,
    crop,
    selectedSymptomIds: selected,
    selectedSymptoms: selected.map(nameOf),
    unmatchedSymptomIds,
    unmatchedSymptoms: unmatchedSymptomIds.map(nameOf),
    formula: 'overlap = documented selected symptoms / selected symptoms. Used only to order records and choose a relevance label.',
    results
  }
}

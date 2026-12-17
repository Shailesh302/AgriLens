import fs from 'fs'
import { matchDiseases } from '../services/matching.js'

const dataset = JSON.parse(fs.readFileSync(new URL('../data/dataset.json', import.meta.url), 'utf8'))

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

const rice = matchDiseases(dataset, 'rice', ['rice-brown-spots', 'rice-wilting'])
assert(rice.results[0].diseaseId === 'rice-brown-spot', 'brown spot should rank first for rice-brown-spots + rice-wilting')
assert(rice.results[0].relevance.key === 'relevant', 'two-of-two overlap should be relevant')
assert(rice.results.every((item) => item.matchCount > 0), 'no zero-overlap diseases')

const wheat = matchDiseases(dataset, 'wheat', ['wheat-white-powder', 'wheat-chlorosis'])
assert(wheat.results[0].diseaseId === 'wheat-powdery-mildew', 'wheat powdery mildew should rank first')

const tomato = matchDiseases(dataset, 'tomato', ['tomato-yellow-leaves', 'tomato-wilting', 'tomato-stunted-growth'])
assert(tomato.results[0].diseaseId === 'tomato-fusarium-wilt', 'fusarium wilt should lead that tomato combination')
assert(!tomato.results.some((item) => item.relevance.label.toLowerCase().includes('probability')), 'labels must not imply probability')

const cotton = matchDiseases(dataset, 'cotton', ['cotton-leaf-curling', 'cotton-stunted-growth'])
assert(cotton.results[0].diseaseId === 'cotton-leaf-curl', 'cotton leaf curl should rank first')

const chilli = matchDiseases(dataset, 'chilli', ['chilli-wilting'])
assert(chilli.results.length === 1 && chilli.results[0].diseaseId === 'chilli-bacterial-wilt', 'chilli wilt maps to bacterial wilt')
assert(chilli.results[0].relevance.key === 'more-info', 'a single symptom needs more information')

let rejectedCrossCrop = false
try {
  matchDiseases(dataset, 'rice', ['wheat-white-powder'])
} catch {
  rejectedCrossCrop = true
}
assert(rejectedCrossCrop, 'cross-crop symptom selection must be rejected')

console.log('Crop-specific symptom matching checks passed across all 5 crops.')

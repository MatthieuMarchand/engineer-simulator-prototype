import assert from 'node:assert/strict'
import { simulatePath } from '../src/engine/gameEngine.js'

/**
 * Exhaustive truth table from scenario/02_SYSTEME_ET_MATRICE/matrice_16_chemins.md
 * verifying all 16 combinations (AAAA -> BBBB).
 */
const EXPECTED_MATRIX = [
  { path: 'AAAA', g0945: [6, 5, 0], v3: '3-AA', g1005: [7, 6, -1], v4: '4-FRICTION', final: [9, 7, -3], ending: 'FIN_4' },
  { path: 'AAAB', g0945: [6, 5, 0], v3: '3-AA', g1005: [7, 6, -1], v4: '4-FRICTION', final: [6, 6, 0], ending: 'FIN_5' },
  { path: 'AABA', g0945: [6, 5, 0], v3: '3-AA', g1005: [4, 4, 2], v4: '4-BUDGET', final: [6, 5, 0], ending: 'FIN_5' },
  { path: 'AABB', g0945: [6, 5, 0], v3: '3-AA', g1005: [4, 4, 2], v4: '4-BUDGET', final: [3, 4, 3], ending: 'FIN_3' },
  { path: 'ABAA', g0945: [5, 1, 3], v3: '3-AB', g1005: [6, 2, 2], v4: '4-BUDGET', final: [8, 3, 0], ending: 'FIN_5' },
  { path: 'ABAB', g0945: [5, 1, 3], v3: '3-AB', g1005: [6, 2, 2], v4: '4-BUDGET', final: [5, 2, 3], ending: 'FIN_3' },
  { path: 'ABBA', g0945: [5, 1, 3], v3: '3-AB', g1005: [3, 0, 5], v4: '4-BOTS', final: [5, 1, 3], ending: 'FIN_2' },
  { path: 'ABBB', g0945: [5, 1, 3], v3: '3-AB', g1005: [3, 0, 5], v4: '4-BOTS', final: [2, 0, 6], ending: 'FIN_2' },
  { path: 'BAAA', g0945: [4, 5, -3], v3: '3-BA', g1005: [5, 6, -4], v4: '4-FRICTION', final: [7, 7, -6], ending: 'FIN_4' },
  { path: 'BAAB', g0945: [4, 5, -3], v3: '3-BA', g1005: [5, 6, -4], v4: '4-FRICTION', final: [4, 6, -3], ending: 'FIN_4' },
  { path: 'BABA', g0945: [4, 5, -3], v3: '3-BA', g1005: [2, 4, -1], v4: '4-CRITIQUE', final: [4, 5, -3], ending: 'FIN_4' },
  { path: 'BABB', g0945: [4, 5, -3], v3: '3-BA', g1005: [2, 4, -1], v4: '4-CRITIQUE', final: [1, 4, 0], ending: 'FIN_1' },
  { path: 'BBAA', g0945: [3, 1, 0], v3: '3-BB', g1005: [4, 2, -1], v4: '4-FRICTION', final: [6, 3, -3], ending: 'FIN_4' },
  { path: 'BBAB', g0945: [3, 1, 0], v3: '3-BB', g1005: [4, 2, -1], v4: '4-FRICTION', final: [3, 2, 0], ending: 'FIN_5' },
  { path: 'BBBA', g0945: [3, 1, 0], v3: '3-BB', g1005: [1, 0, 2], v4: '4-CRITIQUE', final: [3, 1, 0], ending: 'FIN_2' },
  { path: 'BBBB', g0945: [3, 1, 0], v3: '3-BB', g1005: [1, 0, 2], v4: '4-CRITIQUE', final: [0, 0, 3], ending: 'FIN_1' }
]

const EXPECTED_NODE_FLOW = [
  'intro',
  'act1_dilemma',
  'act1_feedback',
  'act2_dilemma',
  'act2_feedback',
  'act3_dilemma',
  'act3_feedback',
  'act4_dilemma',
  'act4_resolution',
  'epilogue'
]

function gaugesToTuple(g) {
  return [g.stabilite, g.securite, g.experience_budget]
}

const endingCounts = { FIN_1: 0, FIN_2: 0, FIN_3: 0, FIN_4: 0, FIN_5: 0 }
const rows = []

for (const expected of EXPECTED_MATRIX) {
  const result = simulatePath(expected.path)

  assert.equal(result.path, expected.path, `Path mismatch for ${expected.path}`)
  assert.deepEqual(
    result.visitedNodes.map((n) => n.id),
    EXPECTED_NODE_FLOW,
    `Node flow mismatch for ${expected.path}`
  )
  assert.deepEqual(gaugesToTuple(result.gaugesAt09h45), expected.g0945, `09h45 gauges mismatch for ${expected.path}`)
  assert.equal(result.act3Variant, expected.v3, `Act 3 variant mismatch for ${expected.path}`)
  assert.deepEqual(gaugesToTuple(result.gaugesAt10h05), expected.g1005, `10h05 gauges mismatch for ${expected.path}`)
  assert.equal(result.act4Variant, expected.v4, `Act 4 variant mismatch for ${expected.path}`)
  assert.deepEqual(gaugesToTuple(result.finalGauges), expected.final, `Final gauges mismatch for ${expected.path}`)
  assert.equal(result.endingId, expected.ending, `Ending mismatch for ${expected.path}`)

  assert.ok(result.finalStats.tauxVraisFans > 0, `Missing tauxVraisFans for ${expected.path}`)
  assert.ok(result.finalStats.factureCloudEur > 0, `Missing factureCloudEur for ${expected.path}`)
  assert.ok(result.finalStats.tempsAttente.length > 0, `Missing tempsAttente for ${expected.path}`)

  endingCounts[result.endingId] += 1

  rows.push({
    Chemin: result.path,
    'Acte 3': result.act3Variant,
    'Acte 4': result.act4Variant,
    'Score (STA,SEC,UXB)': `(${gaugesToTuple(result.finalGauges).join(', ')})`,
    Fin: result.endingId,
    Fans: result.finalStats.tauxVraisFansLabel,
    Facture: result.finalStats.factureCloudLabel,
    Attente: result.finalStats.tempsAttente
  })
}

assert.deepEqual(endingCounts, {
  FIN_1: 2,
  FIN_2: 3,
  FIN_3: 2,
  FIN_4: 5,
  FIN_5: 4
})

console.table(rows)
console.log('✅ All 16 paths (AAAA -> BBBB) verified with 0 errors and 0 dead ends!')
console.log('📊 Ending distribution:', endingCounts)

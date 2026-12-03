import scenario from '../data/scenario.json' with { type: 'json' }

/**
 * Pure, deterministic state engine for "Horizon Sound : J-21".
 *
 * Manages:
 * - Choice history (['A', 'B', ...])
 * - Hidden gauges: stabilite (STA), securite (SEC), experience_budget (UXB)
 * - Dynamic crossings at Act 3 (09h45) and Act 4 (10h05)
 * - Ending resolution (FIN_1 .. FIN_5) & final metrics (fans %, Cloud bill, wait time)
 */

export const GAUGE_KEYS = Object.freeze(['stabilite', 'securite', 'experience_budget'])

/**
 * Create a fresh initial game state.
 * @param {string[]} unlockedEndings Previously unlocked ending IDs (e.g. from localStorage)
 */
export function createInitialState(unlockedEndings = []) {
  const { initialGauges } = scenario.system
  return {
    currentNodeId: scenario.startNodeId,
    choices: [],
    gauges: {
      stabilite: initialGauges.stabilite,
      securite: initialGauges.securite,
      experience_budget: initialGauges.experience_budget
    },
    crossings: {
      act3: null,
      act4: null
    },
    endingId: null,
    finalStats: null,
    unlockedEndings: Array.from(new Set(unlockedEndings)),
    isFinished: false
  }
}

/**
 * Evaluate a single numeric comparator object against a gauge value.
 * Supports: eq, neq, gt, gte, lt, lte.
 */
function matchNumericComparator(value, rule) {
  if (typeof rule === 'number') {
    return value === rule
  }
  if (rule.eq !== undefined && value !== rule.eq) return false
  if (rule.neq !== undefined && value === rule.neq) return false
  if (rule.gt !== undefined && !(value > rule.gt)) return false
  if (rule.gte !== undefined && !(value >= rule.gte)) return false
  if (rule.lt !== undefined && !(value < rule.lt)) return false
  if (rule.lte !== undefined && !(value <= rule.lte)) return false
  return true
}

/**
 * Evaluate a declarative condition from scenario.json against the current state.
 * @param {object|null|undefined} condition
 * @param {{ choices: string[], gauges: Record<string, number> }} state
 * @returns {boolean}
 */
export function evaluateCondition(condition, state) {
  if (!condition || condition.default === true) {
    return true
  }

  if (condition.all) {
    return condition.all.every((sub) => evaluateCondition(sub, state))
  }

  if (condition.any) {
    return condition.any.some((sub) => evaluateCondition(sub, state))
  }

  if (condition.not) {
    return !evaluateCondition(condition.not, state)
  }

  if (condition.choices) {
    for (const [slotKey, expected] of Object.entries(condition.choices)) {
      const index = Number(slotKey) - 1
      if (state.choices[index] !== expected) {
        return false
      }
    }
  }

  if (condition.gauges) {
    for (const [gaugeKey, comparator] of Object.entries(condition.gauges)) {
      const currentVal = state.gauges[gaugeKey]
      if (currentVal === undefined || !matchNumericComparator(currentVal, comparator)) {
        return false
      }
    }
  }

  return true
}

/**
 * Resolve a dynamic crossing ('act3' or 'act4') in strict rule priority order.
 * @param {'act3'|'act4'} crossingId
 * @param {object} state
 * @returns {{ variantId: string, label: string }}
 */
export function resolveCrossing(crossingId, state) {
  const rules = scenario.system.crossings[crossingId]
  if (!rules) {
    throw new Error(`Unknown crossingId: "${crossingId}"`)
  }

  const matched = rules.find((rule) => evaluateCondition(rule.condition, state))
  if (!matched) {
    throw new Error(
      `No variant matched for crossing "${crossingId}" with choices=${state.choices.join('')} gauges=${JSON.stringify(state.gauges)}`
    )
  }

  return {
    variantId: matched.variantId,
    label: matched.label
  }
}

/**
 * Resolve the ending ID (FIN_1 .. FIN_5) from the final gauges using strict priority order.
 * @param {Record<string, number>} gauges
 * @returns {string}
 */
export function resolveEndingId(gauges) {
  const matched = scenario.system.endingRules.find((rule) =>
    evaluateCondition(rule.condition, { choices: [], gauges })
  )
  if (!matched) {
    throw new Error(`Unable to resolve ending for gauges=${JSON.stringify(gauges)}`)
  }
  return matched.endingId
}

/**
 * Resolve the final concrete statistics (fans %, Cloud invoice, wait time) for an ending.
 * @param {string} endingId
 * @param {object} state
 */
export function resolveFinalStats(endingId, state) {
  const ending = scenario.endings[endingId]
  if (!ending) {
    throw new Error(`Unknown endingId: "${endingId}"`)
  }

  const matched = ending.statsRules.find((rule) => evaluateCondition(rule.condition, state))
  if (!matched) {
    throw new Error(`No statsRule matched for ending "${endingId}" and path "${state.choices.join('')}"`)
  }

  const { condition: _ignored, ...stats } = matched
  return {
    ...stats,
    budgetMaxEur: scenario.meta.keyFigures.budgetMaxEur,
    budgetExceeded: stats.factureCloudEur > scenario.meta.keyFigures.budgetMaxEur
  }
}

/**
 * Filter a list of narrative blocks by their declarative conditions.
 */
function filterBlocks(blocks = [], state) {
  return blocks
    .filter((block) => evaluateCondition(block.condition, state))
    .map((block) => ({
      ...block,
      character: block.speaker ? scenario.characters[block.speaker] || null : null
    }))
}

/**
 * Resolve choice options (including conditional option summaries such as Act 3).
 */
function resolveChoicePrompt(choiceConfig, state) {
  if (!choiceConfig) return null

  return {
    choiceIndex: choiceConfig.choiceIndex,
    ui: choiceConfig.ui,
    contextLabel: choiceConfig.contextLabel,
    prompt: choiceConfig.prompt,
    options: choiceConfig.options.map((opt) => {
      let summary = opt.summary || ''
      if (!summary && Array.isArray(opt.summaryVariants)) {
        const matched = opt.summaryVariants.find((v) => evaluateCondition(v.condition, state))
        summary = matched ? matched.text : ''
      }
      return {
        key: opt.key,
        code: opt.code,
        label: opt.label,
        summary,
        advocates: (opt.advocates || []).map((id) => scenario.characters[id]).filter(Boolean),
        effects: { ...opt.effects }
      }
    })
  }
}

/**
 * Return the resolved, UI-ready view of the current narrative node.
 * @param {object} state
 */
export function getCurrentNodeView(state) {
  const node = scenario.nodes[state.currentNodeId]
  if (!node) {
    throw new Error(`Invalid currentNodeId: "${state.currentNodeId}"`)
  }

  const baseView = {
    id: node.id,
    act: node.act,
    type: node.type,
    title: node.title,
    theme: node.theme || null,
    timestamp: node.timestamp,
    countdownLabel: node.countdownLabel,
    location: node.location || null,
    next: node.next,
    canAdvance: node.type !== 'choice' && node.next !== null
  }

  if (node.type === 'narrative' || node.type === 'feedback') {
    return {
      ...baseView,
      blocks: filterBlocks(node.blocks, state),
      choice: null,
      variant: null,
      ending: null
    }
  }

  if (node.type === 'choice') {
    let blocks = []
    let variant = null

    if (node.crossingId) {
      variant = resolveCrossing(node.crossingId, state)
      const variantData = node.variants[variant.variantId]
      if (!variantData) {
        throw new Error(`Missing variant "${variant.variantId}" on node "${node.id}"`)
      }
      blocks = [
        ...filterBlocks(node.sharedOpeningBlocks, state),
        ...filterBlocks(variantData.blocks, state)
      ]
    } else {
      blocks = filterBlocks(node.blocks, state)
    }

    return {
      ...baseView,
      variant,
      blocks,
      choice: resolveChoicePrompt(node.choice, state),
      ending: null
    }
  }

  if (node.type === 'resolution') {
    const endingId = state.endingId || resolveEndingId(state.gauges)
    const branchBlocks = node.branchesByEnding[endingId]
    if (!branchBlocks) {
      throw new Error(`Missing resolution branch for ending "${endingId}"`)
    }
    return {
      ...baseView,
      blocks: [
        ...filterBlocks(node.sharedOpeningBlocks, state),
        ...filterBlocks(branchBlocks, state)
      ],
      choice: null,
      variant: null,
      endingId
    }
  }

  if (node.type === 'epilogue') {
    const endingId = state.endingId || resolveEndingId(state.gauges)
    const endingData = scenario.endings[endingId]
    if (!endingData) {
      throw new Error(`Missing epilogue data for ending "${endingId}"`)
    }
    const stats = state.finalStats || resolveFinalStats(endingId, state)
    return {
      ...baseView,
      title: `${endingData.title} — « ${endingData.subtitle} »`,
      blocks: filterBlocks(endingData.blocks, state),
      choice: null,
      variant: null,
      ending: {
        id: endingData.id,
        number: endingData.number,
        rank: endingData.rank,
        title: endingData.title,
        subtitle: endingData.subtitle,
        badge: endingData.badge,
        emoji: endingData.emoji,
        rocketMetaphor: endingData.rocketMetaphor,
        lesson: endingData.lesson,
        ctaLabel: endingData.ctaLabel,
        stats,
        pathCode: getPathCode(state.choices),
        unlockedCount: state.unlockedEndings.length,
        totalEndings: scenario.meta.totalEndings
      }
    }
  }

  throw new Error(`Unsupported node type: "${node.type}"`)
}

/**
 * Apply a binary choice ('A' or 'B') on the current choice node and return the next state.
 * @param {object} state
 * @param {'A'|'B'} optionKey
 */
export function applyChoice(state, optionKey) {
  const node = scenario.nodes[state.currentNodeId]
  if (!node || node.type !== 'choice' || !node.choice) {
    throw new Error(`Cannot apply choice on node "${state.currentNodeId}" (type: ${node?.type})`)
  }

  const normalizedKey = String(optionKey).toUpperCase()
  const selected = node.choice.options.find((opt) => opt.key === normalizedKey)
  if (!selected) {
    throw new Error(`Invalid option "${optionKey}" for choice ${node.choice.choiceIndex}`)
  }

  const expectedLength = node.choice.choiceIndex - 1
  if (state.choices.length !== expectedLength) {
    throw new Error(
      `Choice history length mismatch: expected ${expectedLength} before Choice ${node.choice.choiceIndex}, got ${state.choices.length}`
    )
  }

  const nextChoices = [...state.choices, selected.key]
  const nextGauges = {
    stabilite: state.gauges.stabilite + (selected.effects.stabilite || 0),
    securite: state.gauges.securite + (selected.effects.securite || 0),
    experience_budget: state.gauges.experience_budget + (selected.effects.experience_budget || 0)
  }

  let nextEndingId = state.endingId
  let nextFinalStats = state.finalStats
  let nextUnlocked = state.unlockedEndings

  if (nextChoices.length === scenario.meta.totalChoices) {
    nextEndingId = resolveEndingId(nextGauges)
    nextFinalStats = resolveFinalStats(nextEndingId, {
      choices: nextChoices,
      gauges: nextGauges
    })
    nextUnlocked = Array.from(new Set([...state.unlockedEndings, nextEndingId]))
  }

  return {
    ...state,
    currentNodeId: node.next,
    choices: nextChoices,
    gauges: nextGauges,
    endingId: nextEndingId,
    finalStats: nextFinalStats,
    unlockedEndings: nextUnlocked
  }
}

/**
 * Advance from a non-choice node (narrative, feedback, resolution) to its next node.
 * Automatically records dynamic crossing variants when entering Act 3 and Act 4.
 * @param {object} state
 */
export function advanceNode(state) {
  const node = scenario.nodes[state.currentNodeId]
  if (!node) {
    throw new Error(`Invalid currentNodeId: "${state.currentNodeId}"`)
  }
  if (node.type === 'choice') {
    throw new Error(`Node "${node.id}" requires applyChoice(state, 'A' | 'B') instead of advanceNode()`)
  }
  if (!node.next) {
    return {
      ...state,
      isFinished: true
    }
  }

  const nextNode = scenario.nodes[node.next]
  if (!nextNode) {
    throw new Error(`Dead end detected: target node "${node.next}" does not exist`)
  }

  const nextCrossings = { ...state.crossings }
  if (nextNode.crossingId === 'act3') {
    nextCrossings.act3 = resolveCrossing('act3', state).variantId
  } else if (nextNode.crossingId === 'act4') {
    nextCrossings.act4 = resolveCrossing('act4', state).variantId
  }

  return {
    ...state,
    currentNodeId: nextNode.id,
    crossings: nextCrossings,
    isFinished: nextNode.type === 'epilogue'
  }
}

/**
 * Format choice array into a canonical path code (e.g. ['B','B','A','B'] -> 'BBAB').
 * @param {string[]} choices
 */
export function getPathCode(choices = []) {
  return choices.join('')
}

/**
 * Run a complete deterministic playthrough for a 4-choice sequence (e.g. 'BBAB' or ['B','B','A','B']).
 * Returns full trace, snapshots, crossings, ending, and final stats.
 * @param {string|string[]} pathInput
 */
export function simulatePath(pathInput) {
  const sequence = Array.isArray(pathInput)
    ? pathInput.map((c) => String(c).toUpperCase())
    : String(pathInput).toUpperCase().split('')

  if (sequence.length !== scenario.meta.totalChoices) {
    throw new Error(`Expected ${scenario.meta.totalChoices} choices, received ${sequence.length}`)
  }

  let state = createInitialState()
  const visitedNodes = []
  let gaugesAt09h45 = null
  let gaugesAt10h05 = null
  let choiceCursor = 0
  let safetyGuard = 0

  while (safetyGuard < 30) {
    safetyGuard += 1
    const view = getCurrentNodeView(state)

    if (!view.blocks || view.blocks.length === 0) {
      throw new Error(`Node "${view.id}" produced 0 visible blocks for path "${sequence.join('')}"`)
    }

    visitedNodes.push({
      id: view.id,
      type: view.type,
      variantId: view.variant?.variantId || null,
      blockCount: view.blocks.length
    })

    if (view.id === 'act3_dilemma') {
      gaugesAt09h45 = { ...state.gauges }
    }
    if (view.id === 'act4_dilemma') {
      gaugesAt10h05 = { ...state.gauges }
    }

    if (view.type === 'epilogue') {
      return {
        path: getPathCode(state.choices),
        visitedNodes,
        gaugesAt09h45,
        act3Variant: state.crossings.act3,
        gaugesAt10h05,
        act4Variant: state.crossings.act4,
        finalGauges: { ...state.gauges },
        endingId: state.endingId,
        endingTitle: view.ending.subtitle,
        endingBadge: view.ending.badge,
        finalStats: view.ending.stats,
        epilogueBlockCount: view.blocks.length
      }
    }

    if (view.type === 'choice') {
      const nextChoice = sequence[choiceCursor]
      choiceCursor += 1
      if (!view.choice || view.choice.options.length !== 2) {
        throw new Error(`Choice node "${view.id}" must expose exactly 2 options`)
      }
      for (const opt of view.choice.options) {
        if (!opt.label || !opt.summary) {
          throw new Error(`Choice option "${opt.code}" on "${view.id}" is missing label or summary`)
        }
      }
      state = applyChoice(state, nextChoice)
    } else {
      state = advanceNode(state)
    }
  }

  throw new Error(`Infinite loop detected while simulating path "${sequence.join('')}"`)
}

/**
 * Helpers to expose read-only scenario metadata to the UI layer.
 */
export function getScenarioMeta() {
  return scenario.meta
}

export function getCharacter(characterId) {
  return scenario.characters[characterId] || null
}

export function getAllCharacters() {
  return Object.values(scenario.characters)
}

export function getEndingMeta(endingId) {
  return scenario.endings[endingId] || null
}

export function getAllEndingsMeta() {
  return Object.values(scenario.endings).map((e) => ({
    id: e.id,
    number: e.number,
    rank: e.rank,
    title: e.title,
    subtitle: e.subtitle,
    badge: e.badge,
    emoji: e.emoji,
    rocketMetaphor: e.rocketMetaphor,
    lesson: e.lesson
  }))
}

const CHOICE_NODE_IDS = ['act1_dilemma', 'act2_dilemma', 'act3_dilemma', 'act4_dilemma']
const CHOICE_TIMESTAMPS = ['J-21', 'J-10', 'Jour J — 09h45', 'Jour J — 10h05']

/**
 * Canonical representative 4-choice paths for Demo mode direct jump to each of the 5 endings.
 */
export const DEMO_ENDING_PATHS = Object.freeze({
  FIN_1: ['B', 'B', 'B', 'B'],
  FIN_2: ['A', 'B', 'B', 'B'],
  FIN_3: ['A', 'A', 'B', 'B'],
  FIN_4: ['B', 'A', 'A', 'A'],
  FIN_5: ['B', 'B', 'A', 'B']
})

/**
 * Build a human-readable recap of the choices made so far (up to 4 decisions).
 * @param {string[]} choices
 */
export function getChoiceRecap(choices = []) {
  return choices.map((choiceKey, idx) => {
    const node = scenario.nodes[CHOICE_NODE_IDS[idx]]
    const option = node?.choice?.options.find((opt) => opt.key === choiceKey)
    let summary = option?.summary || ''
    if (!summary && Array.isArray(option?.summaryVariants)) {
      const matched = option.summaryVariants.find((v) =>
        evaluateCondition(v.condition, { choices: choices.slice(0, idx), gauges: {} })
      )
      summary = matched ? matched.text : ''
    }
    return {
      step: idx + 1,
      timestamp: CHOICE_TIMESTAMPS[idx] || `Acte ${idx + 1}`,
      key: choiceKey,
      code: option?.code || `${idx + 1}${choiceKey}`,
      label: option?.label || `Option ${choiceKey}`,
      summary
    }
  })
}

/**
 * Create an authentic engine state positioned directly on the Epilogue for a given endingId.
 * Replays the canonical demo path through the real engine so gauges, crossings, stats, and
 * dialogue variants remain 100% coherent.
 * @param {string} endingId
 * @param {string[]} unlockedEndings
 */
export function createStateForEnding(endingId, unlockedEndings = []) {
  const path = DEMO_ENDING_PATHS[endingId]
  if (!path) {
    throw new Error(`Unknown endingId for demo jump: "${endingId}"`)
  }

  let state = createInitialState(unlockedEndings)
  let choiceCursor = 0

  while (state.currentNodeId !== 'epilogue') {
    const node = scenario.nodes[state.currentNodeId]
    if (node.type === 'choice') {
      state = applyChoice(state, path[choiceCursor])
      choiceCursor += 1
    } else {
      state = advanceNode(state)
    }
  }

  return state
}

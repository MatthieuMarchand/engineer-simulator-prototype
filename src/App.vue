<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import {
  createInitialState,
  createStateForEnding,
  getCurrentNodeView,
  applyChoice,
  advanceNode
} from '@/engine/gameEngine'
import {
  loadUnlockedEndings,
  saveUnlockedEndings,
  clearUnlockedEndings
} from '@/utils/storage'
import HomeScreen from '@/components/HomeScreen.vue'
import GameHeader from '@/components/GameHeader.vue'
import SceneIllustration from '@/components/SceneIllustration.vue'
import FeedbackTransitionCard from '@/components/FeedbackTransitionCard.vue'
import MessageBlock from '@/components/MessageBlock.vue'
import ChoicePanel from '@/components/ChoicePanel.vue'
import EpilogueScreen from '@/components/EpilogueScreen.vue'
import DemoModal from '@/components/DemoModal.vue'

const HEADER_UI_TYPES = new Set([
  'VISIO_EQUIPE',
  'CHAT_PRO',
  'ALERTE_CRISE',
  'LIVE_TICKER',
  'COMPTE_A_REBOURS'
])

const SHAKE_UI_TYPES = new Set(['NOTIFICATION_ALERTE', 'ALERTE_CRISE', 'ECRAN_ROUGE'])

const NEXT_CTA_LABELS = {
  intro: 'Passer au premier arbitrage (J-21) →',
  act1_feedback: 'Passer à J-10 : Alerte Sécurité →',
  act2_feedback: 'Entrer en War Room (09h45) →',
  act3_feedback: 'Affronter la crise en direct (10h05) →',
  act4_resolution: 'Découvrir le lendemain matin (09h00) →'
}

const unlockedEndings = ref(loadUnlockedEndings())
const screen = ref('home') // 'home' | 'playing'
const gameState = ref(createInitialState(unlockedEndings.value))
const visibleCount = ref(1)
const lastDecisionFlash = ref(null)
const isNewEnding = ref(false)
const showDemoModal = ref(false)
const isShaking = ref(false)
const feedRef = ref(null)

let shakeTimer = null

const nodeView = computed(() => getCurrentNodeView(gameState.value))
const blocks = computed(() => nodeView.value.blocks || [])
const visibleBlocks = computed(() => blocks.value.slice(0, visibleCount.value))
const allBlocksRevealed = computed(() => visibleCount.value >= blocks.value.length)

const showFeedbackFlash = computed(
  () =>
    lastDecisionFlash.value !== null &&
    (nodeView.value.type === 'feedback' || nodeView.value.type === 'resolution')
)

const isCrisisActive = computed(() => {
  if (screen.value !== 'playing') return false
  if (nodeView.value.id === 'act4_dilemma') return true
  const latest = visibleBlocks.value[visibleBlocks.value.length - 1]
  return Boolean(latest && SHAKE_UI_TYPES.has(latest.ui))
})

const nextButtonLabel = computed(
  () => NEXT_CTA_LABELS[nodeView.value.id] || 'Continuer →'
)

const sceneSubtitle = computed(() => {
  if (nodeView.value.variant?.label) return nodeView.value.variant.label
  if (nodeView.value.theme) return nodeView.value.theme
  return nodeView.value.timestamp || ''
})

function triggerCrisisAlert() {
  if (shakeTimer) window.clearTimeout(shakeTimer)
  isShaking.value = false
  window.requestAnimationFrame(() => {
    isShaking.value = true
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([60, 40, 90])
    }
    shakeTimer = window.setTimeout(() => {
      isShaking.value = false
    }, 520)
  })
}

function initialRevealCountFor(view) {
  const list = view.blocks || []
  if (list.length <= 1) return list.length
  return HEADER_UI_TYPES.has(list[0].ui) ? 2 : 1
}

async function scrollFeedTo(position) {
  await nextTick()
  const el = feedRef.value
  if (!el) return
  if (position === 'top') {
    el.scrollTo({ top: 0, behavior: 'auto' })
  } else {
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }
}

function startMission() {
  gameState.value = createInitialState(unlockedEndings.value)
  lastDecisionFlash.value = null
  isNewEnding.value = false
  screen.value = 'playing'
  visibleCount.value = initialRevealCountFor(nodeView.value)
  scrollFeedTo('top')
}

function goHome() {
  screen.value = 'home'
}

function revealNext() {
  if (!allBlocksRevealed.value) {
    visibleCount.value += 1
    scrollFeedTo('bottom')
  }
}

function revealAll() {
  visibleCount.value = blocks.value.length
  scrollFeedTo('bottom')
}

function handleChoice(optionKey) {
  const currentChoice = nodeView.value.choice
  const chosenOption = currentChoice?.options.find((o) => o.key === optionKey)
  const previousUnlocked = new Set(unlockedEndings.value)

  const nextState = applyChoice(gameState.value, optionKey)
  gameState.value = nextState

  if (nextState.endingId) {
    isNewEnding.value = !previousUnlocked.has(nextState.endingId)
    unlockedEndings.value = saveUnlockedEndings(nextState.unlockedEndings)
  }

  if (chosenOption) {
    const isUrgent = currentChoice.choiceIndex === 4
    lastDecisionFlash.value = {
      channel: isUrgent ? '⚡ WAR ROOM • EXÉCUTION EN DIRECT' : '⚡ FLASH #HORIZON-LANCEMENT',
      timestamp: currentChoice.contextLabel,
      label: chosenOption.label,
      subtext: chosenOption.summary,
      tone: isUrgent ? 'urgent' : 'info'
    }
  }

  visibleCount.value = initialRevealCountFor(nodeView.value)
  scrollFeedTo('top')
}

function handleAdvance() {
  lastDecisionFlash.value = null
  gameState.value = advanceNode(gameState.value)
  visibleCount.value = initialRevealCountFor(nodeView.value)
  scrollFeedTo('top')

  if (nodeView.value.id === 'act4_dilemma') {
    triggerCrisisAlert()
  }
}

// Secret Demo Mode actions
function handleJumpToEnding(endingId) {
  const previousUnlocked = new Set(unlockedEndings.value)
  const nextState = createStateForEnding(endingId, unlockedEndings.value)
  gameState.value = nextState
  isNewEnding.value = !previousUnlocked.has(endingId)
  unlockedEndings.value = saveUnlockedEndings(nextState.unlockedEndings)
  lastDecisionFlash.value = null
  screen.value = 'playing'
  showDemoModal.value = false
}

function handleResetEndings() {
  unlockedEndings.value = clearUnlockedEndings()
  gameState.value = {
    ...gameState.value,
    unlockedEndings: []
  }
  isNewEnding.value = false
}

// Trigger physical vibration/shake when dramatic 10h05 / 503 alert cards appear
watch(
  () => visibleBlocks.value[visibleBlocks.value.length - 1]?.id,
  () => {
    const latest = visibleBlocks.value[visibleBlocks.value.length - 1]
    if (screen.value === 'playing' && latest && SHAKE_UI_TYPES.has(latest.ui)) {
      triggerCrisisAlert()
    }
  }
)
</script>

<template>
  <main
    class="mobile-viewport"
    :class="{
      'is-shaking': isShaking,
      'is-crisis-mode': isCrisisActive
    }"
  >
    <!-- START SCREEN -->
    <HomeScreen
      v-if="screen === 'home'"
      :unlocked-endings="unlockedEndings"
      @start="startMission"
      @open-demo="showDemoModal = true"
    />

    <!-- ACTIVE GAMEPLAY & EPILOGUE -->
    <section v-else class="game-shell">
      <GameHeader
        :act="nodeView.act"
        :timestamp="nodeView.timestamp"
        :decisions-made="gameState.choices.length"
        :total-decisions="4"
        @home="goHome"
        @open-demo="showDemoModal = true"
      />

      <!-- EPILOGUE SCREEN (Lendemain 09h00) -->
      <EpilogueScreen
        v-if="nodeView.type === 'epilogue'"
        :node-view="nodeView"
        :choices="gameState.choices"
        :unlocked-endings="unlockedEndings"
        :is-new-ending="isNewEnding"
        @replay="startMission"
        @home="goHome"
      />

      <!-- NARRATIVE / CHOICE / FEEDBACK / RESOLUTION STAGE -->
      <template v-else>
        <div
          ref="feedRef"
          class="mobile-scroll-area stage-feed"
          @click="!allBlocksRevealed && revealNext()"
        >
          <SceneIllustration
            :scene="nodeView.id"
            :badge="nodeView.countdownLabel"
            :title="nodeView.title"
            :subtitle="sceneSubtitle"
            aspect="compact"
          />

          <!-- Immediate Post-Choice Transition Card -->
          <FeedbackTransitionCard
            v-if="showFeedbackFlash"
            :decision="lastDecisionFlash"
          />

          <!-- Progressive Narrative / Dialogue Bubbles -->
          <div class="stage-feed__messages">
            <MessageBlock
              v-for="(block, index) in visibleBlocks"
              :key="block.id"
              :block="block"
              :is-latest="index === visibleBlocks.length - 1"
            />
          </div>

          <!-- Tap Cue -->
          <p v-if="!allBlocksRevealed" class="tap-hint">
            Touche l’écran pour lire la suite…
          </p>
        </div>

        <!-- BOTTOM DOCK: Continue OR Choice Cards OR Next Act CTA -->
        <ChoicePanel
          v-if="allBlocksRevealed && nodeView.type === 'choice' && nodeView.choice"
          :choice="nodeView.choice"
          @select="handleChoice"
        />

        <footer v-else class="stage-footer">
          <div v-if="!allBlocksRevealed" class="stage-footer__row">
            <button type="button" class="btn-continue" @click="revealNext">
              Continuer ({{ visibleCount }}/{{ blocks.length }})
            </button>
            <button type="button" class="btn-fast" @click="revealAll">
              Tout lire
            </button>
          </div>

          <button
            v-else-if="nodeView.canAdvance"
            type="button"
            class="btn-next-act"
            @click="handleAdvance"
          >
            {{ nextButtonLabel }}
          </button>
        </footer>
      </template>
    </section>

    <!-- SECRET DEMO & DEBUG MODAL (3x rapid tap on top date badge or title) -->
    <DemoModal
      :open="showDemoModal"
      :game-state="gameState"
      :unlocked-endings="unlockedEndings"
      @close="showDemoModal = false"
      @jump-ending="handleJumpToEnding"
      @reset-endings="handleResetEndings"
    />
  </main>
</template>

<style scoped lang="scss">
.game-shell {
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.stage-feed {
  padding: 12px 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;

  &__messages {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}

.tap-hint {
  text-align: center;
  font-size: 0.72rem;
  color: $text-muted;
  padding: 4px 0 8px;
}

.stage-footer {
  flex-shrink: 0;
  padding: 10px 14px calc(14px + env(safe-area-inset-bottom));
  background: rgba($bg-surface, 0.96);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  &__row {
    display: flex;
    gap: 8px;
  }
}

.btn-continue {
  flex: 1;
  min-height: 48px;
  border: none;
  border-radius: $radius-md;
  background: linear-gradient(135deg, $accent-primary, #6366f1);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform $duration-fast ease;

  &:active {
    transform: scale(0.98);
  }
}

.btn-fast {
  min-height: 48px;
  padding: 0 13px;
  border-radius: $radius-md;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: $bg-surface-elevated;
  color: $text-secondary;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;

  &:active {
    background: $bg-surface-card;
  }
}

.btn-next-act {
  width: 100%;
  min-height: 50px;
  border: none;
  border-radius: $radius-md;
  background: linear-gradient(135deg, #f59e0b 0%, #ec4899 58%, #8b5cf6 100%);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.35);
  transition: transform $duration-fast $ease-spring;

  &:active {
    transform: scale(0.98);
  }
}
</style>

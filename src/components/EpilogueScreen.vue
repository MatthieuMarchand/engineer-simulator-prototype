<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import SceneIllustration from '@/components/SceneIllustration.vue'
import MessageBlock from '@/components/MessageBlock.vue'
import { getAllEndingsMeta, getChoiceRecap } from '@/engine/gameEngine'

const props = defineProps({
  nodeView: {
    type: Object,
    required: true
  },
  choices: {
    type: Array,
    default: () => []
  },
  unlockedEndings: {
    type: Array,
    default: () => []
  },
  isNewEnding: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['replay', 'home'])

const scrollRef = ref(null)
const visibleCount = ref(1)
const allEndings = getAllEndingsMeta()

const ending = computed(() => props.nodeView.ending)
const choiceRecap = computed(() => getChoiceRecap(props.choices))
const blocks = computed(() => props.nodeView.blocks || [])
const visibleBlocks = computed(() => blocks.value.slice(0, visibleCount.value))
const allRevealed = computed(() => visibleCount.value >= blocks.value.length)
const unlockedSet = computed(() => new Set(props.unlockedEndings))

const fansStatus = computed(() => {
  const rate = ending.value.stats.tauxVraisFans
  if (rate >= 90) return 'ok'
  if (rate >= 70) return 'warning'
  return 'critical'
})

const budgetStatus = computed(() =>
  ending.value.stats.budgetExceeded ? 'critical' : 'ok'
)

const waitStatus = computed(() => {
  const mins = ending.value.stats.tempsAttenteMinutes
  if (mins <= 12) return 'ok'
  if (mins <= 30) return 'warning'
  return 'critical'
})

async function scrollToBottom() {
  await nextTick()
  const el = scrollRef.value
  if (el) {
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }
}

function revealNext() {
  if (!allRevealed.value) {
    visibleCount.value += 1
    scrollToBottom()
  }
}

function revealAll() {
  visibleCount.value = blocks.value.length
  scrollToBottom()
}

watch(
  () => props.nodeView.ending?.id,
  () => {
    visibleCount.value = 1
  }
)
</script>

<template>
  <section class="epilogue-screen">
    <div
      ref="scrollRef"
      class="mobile-scroll-area epilogue-screen__scroll"
      @click="!allRevealed && revealNext()"
    >
      <!-- Hero Ending Illustration -->
      <SceneIllustration
        :scene="ending.id"
        :badge="`FIN ${ending.number} / ${ending.totalEndings}`"
        :title="ending.subtitle"
        :subtitle="ending.title"
      />

      <!-- Ending Identity Pill -->
      <div class="ending-banner" :class="`ending-banner--${ending.rank}`">
        <div class="ending-banner__head">
          <span class="ending-banner__badge">{{ ending.badge }}</span>
          <span v-if="isNewEnding" class="ending-banner__new">NOUVEAU</span>
        </div>
        <p class="ending-banner__metaphor">🚀 {{ ending.rocketMetaphor }}</p>
      </div>

      <!-- Morning-After Debriefing Messages -->
      <div class="epilogue-feed">
        <MessageBlock
          v-for="(block, index) in visibleBlocks"
          :key="block.id"
          :block="block"
          :is-latest="index === visibleBlocks.length - 1 && !allRevealed"
        />
      </div>

      <!-- Final Stats & Collection Card (Revealed after debriefing) -->
      <Transition name="fade-slide">
        <div v-if="allRevealed" class="bilan-card">
          <header class="bilan-card__head">
            <span class="bilan-card__eyebrow">BILAN DE MISSION • PARCOURS {{ ending.pathCode }}</span>
            <h3 class="bilan-card__title">Résultats du lancement</h3>
          </header>

          <!-- 3 Key Metrics -->
          <div class="metrics-grid">
            <div class="metric-box" :class="`is-${fansStatus}`">
              <span class="metric-box__label">Billets aux vrais fans</span>
              <strong class="metric-box__value">{{ ending.stats.tauxVraisFansLabel }}</strong>
              <span class="metric-box__note">{{ ending.stats.tauxVraisFansNote }}</span>
            </div>

            <div class="metric-box" :class="`is-${budgetStatus}`">
              <span class="metric-box__label">Facture serveurs</span>
              <strong class="metric-box__value">{{ ending.stats.factureCloudLabel }}</strong>
              <span class="metric-box__note">{{ ending.stats.factureCloudNote }}</span>
            </div>

            <div class="metric-box metric-box--wide" :class="`is-${waitStatus}`">
              <span class="metric-box__label">Temps d’attente moyen</span>
              <strong class="metric-box__value">{{ ending.stats.tempsAttente }}</strong>
            </div>
          </div>

          <!-- Engineering Takeaway ("Moment Eurêka") -->
          <blockquote class="eureka-box">
            <span class="eureka-box__tag">💡 CE QUE TU RETIENS</span>
            <p class="eureka-box__text">« {{ ending.lesson }} »</p>
          </blockquote>

          <!-- Visual Recap of the 4 Decisions Made -->
          <div v-if="choiceRecap.length" class="recap-box">
            <div class="recap-box__head">
              <strong>Tes 4 arbitrages</strong>
              <span class="recap-box__code">{{ ending.pathCode }}</span>
            </div>
            <ol class="recap-list">
              <li v-for="item in choiceRecap" :key="item.code" class="recap-item">
                <span class="recap-item__badge" :class="`is-${item.key.toLowerCase()}`">
                  {{ item.code }}
                </span>
                <div class="recap-item__body">
                  <span class="recap-item__time">{{ item.timestamp }}</span>
                  <strong class="recap-item__label">{{ item.label }}</strong>
                </div>
              </li>
            </ol>
          </div>

          <!-- 5 Endings Collection Tracker -->
          <div class="collection-box">
            <div class="collection-box__head">
              <strong>Collection des fins</strong>
              <span>{{ unlockedEndings.length }} / {{ ending.totalEndings }} découvertes</span>
            </div>
            <div class="collection-slots">
              <div
                v-for="item in allEndings"
                :key="item.id"
                class="collection-slot"
                :class="{
                  'is-unlocked': unlockedSet.has(item.id),
                  'is-current': item.id === ending.id
                }"
                :title="unlockedSet.has(item.id) ? item.subtitle : 'Fin verrouillée'"
              >
                <span class="collection-slot__icon">
                  {{ unlockedSet.has(item.id) ? item.emoji : '?' }}
                </span>
                <span class="collection-slot__num">#{{ item.number }}</span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Bottom Action Bar -->
    <footer class="epilogue-screen__footer">
      <template v-if="!allRevealed">
        <div class="continue-row">
          <button type="button" class="btn-continue" @click="revealNext">
            Continuer ({{ visibleCount }}/{{ blocks.length }})
          </button>
          <button type="button" class="btn-skip" @click="revealAll">
            Bilan
          </button>
        </div>
      </template>

      <template v-else>
        <div class="replay-stack">
          <button type="button" class="btn-replay" @click="emit('replay')">
            ↻ Rejouer pour tenter une autre approche
          </button>
          <button type="button" class="btn-home-link" @click="emit('home')">
            Retour à l’écran d’accueil
          </button>
        </div>
      </template>
    </footer>
  </section>
</template>

<style scoped lang="scss">
.epilogue-screen {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  &__scroll {
    padding: 12px 14px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__footer {
    flex-shrink: 0;
    padding: 10px 14px calc(14px + env(safe-area-inset-bottom));
    background: rgba($bg-surface, 0.96);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
}

.ending-banner {
  padding: 10px 13px;
  border-radius: $radius-md;
  background: $bg-surface-elevated;
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 4px;

  &--optimal {
    border-color: rgba($status-ok, 0.55);
    background: linear-gradient(135deg, rgba(34, 197, 94, 0.16), $bg-surface-elevated);
  }

  &--crash,
  &--scalpers {
    border-color: rgba($status-critical, 0.55);
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.16), $bg-surface-elevated);
  }

  &--budget,
  &--friction {
    border-color: rgba($color-clara, 0.55);
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.16), $bg-surface-elevated);
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__badge {
    font-size: 0.88rem;
    font-weight: 800;
    color: $text-primary;
  }

  &__new {
    padding: 2px 7px;
    border-radius: $radius-pill;
    background: $color-clara;
    color: #451a03;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.62rem;
    font-weight: 900;
    flex-shrink: 0;
  }

  &__metaphor {
    font-size: 0.76rem;
    color: $text-secondary;
  }
}

.epilogue-feed {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bilan-card {
  margin-top: 6px;
  padding: 15px 14px;
  border-radius: $radius-lg;
  background: linear-gradient(180deg, $bg-surface-card 0%, $bg-surface-elevated 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);

  &__head {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__eyebrow {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: $accent-primary;
  }

  &__title {
    font-size: 1.05rem;
    font-weight: 800;
    color: $text-primary;
  }
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.metric-box {
  padding: 10px 11px;
  border-radius: $radius-md;
  background: rgba($bg-surface, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 3px;

  &--wide {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  &.is-ok {
    border-color: rgba($status-ok, 0.45);

    .metric-box__value {
      color: #4ade80;
    }
  }

  &.is-warning {
    border-color: rgba($color-clara, 0.45);

    .metric-box__value {
      color: #fbbf24;
    }
  }

  &.is-critical {
    border-color: rgba($status-critical, 0.5);

    .metric-box__value {
      color: #f87171;
    }
  }

  &__label {
    font-size: 0.7rem;
    color: $text-secondary;
  }

  &__value {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 1.15rem;
    font-weight: 900;
    color: $text-primary;
  }

  &__note {
    font-size: 0.66rem;
    color: $text-muted;
    line-height: 1.25;
  }
}

.eureka-box {
  margin: 0;
  padding: 11px 13px;
  border-radius: $radius-md;
  background: rgba($accent-primary, 0.14);
  border-left: 3px solid $accent-primary;
  display: flex;
  flex-direction: column;
  gap: 5px;

  &__tag {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #c4b5fd;
  }

  &__text {
    font-size: 0.84rem;
    line-height: 1.48;
    color: $text-primary;
    font-weight: 500;
  }
}

.recap-box {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.76rem;

    strong {
      color: $text-primary;
    }
  }

  &__code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.68rem;
    font-weight: 800;
    padding: 2px 7px;
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.08);
    color: $text-secondary;
  }
}

.recap-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.recap-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: $radius-sm;
  background: rgba($bg-surface, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.08);

  &__badge {
    min-width: 32px;
    height: 26px;
    padding: 0 6px;
    border-radius: 7px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.72rem;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &.is-a {
      background: rgba($color-mehdi, 0.22);
      border: 1px solid rgba($color-mehdi, 0.6);
      color: #7dd3fc;
    }

    &.is-b {
      background: rgba($color-clara, 0.22);
      border: 1px solid rgba($color-clara, 0.6);
      color: #fde68a;
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  &__time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.64rem;
    color: $text-muted;
  }

  &__label {
    font-size: 0.76rem;
    font-weight: 700;
    color: $text-primary;
    line-height: 1.25;
  }
}

.collection-box {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.76rem;
    color: $text-secondary;

    strong {
      color: $text-primary;
    }
  }
}

.collection-slots {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.collection-slot {
  padding: 8px 4px;
  border-radius: $radius-sm;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  opacity: 0.45;

  &.is-unlocked {
    opacity: 1;
    background: rgba($accent-primary, 0.16);
    border-color: rgba($accent-primary, 0.45);
  }

  &.is-current {
    border-color: $color-clara;
    box-shadow: 0 0 12px rgba($color-clara, 0.35);
  }

  &__icon {
    font-size: 1.05rem;
  }

  &__num {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.62rem;
    color: $text-secondary;
    font-weight: 700;
  }
}

.continue-row {
  display: flex;
  gap: 8px;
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

  &:active {
    transform: scale(0.98);
  }
}

.btn-skip {
  min-height: 48px;
  padding: 0 14px;
  border-radius: $radius-md;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: $bg-surface-elevated;
  color: $text-secondary;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.replay-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.btn-replay {
  width: 100%;
  min-height: 50px;
  border: none;
  border-radius: $radius-md;
  background: linear-gradient(135deg, #f59e0b 0%, #ec4899 58%, #8b5cf6 100%);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(236, 72, 153, 0.3);

  &:active {
    transform: scale(0.98);
  }
}

.btn-home-link {
  width: 100%;
  min-height: 36px;
  border: none;
  background: transparent;
  color: $text-secondary;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
</style>

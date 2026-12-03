<script setup>
import { computed, ref } from 'vue'
import { getAllEndingsMeta, DEMO_ENDING_PATHS } from '@/engine/gameEngine'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  gameState: {
    type: Object,
    required: true
  },
  unlockedEndings: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['close', 'jump-ending', 'reset-endings'])

const endings = getAllEndingsMeta()
const resetFeedback = ref(false)

const unlockedSet = computed(() => new Set(props.unlockedEndings))
const gauges = computed(() => props.gameState.gauges)

const staPercent = computed(() =>
  Math.max(0, Math.min(100, Math.round((gauges.value.stabilite / 9) * 100)))
)
const secPercent = computed(() =>
  Math.max(0, Math.min(100, Math.round((gauges.value.securite / 7) * 100)))
)
// UXB ranges from -6 to +6 -> map to 0%..100% (50% = 0)
const uxbPosition = computed(() =>
  Math.max(0, Math.min(100, Math.round(((gauges.value.experience_budget + 6) / 12) * 100)))
)

const uxbZoneLabel = computed(() => {
  const v = gauges.value.experience_budget
  if (v >= 3) return 'Dérive budget'
  if (v <= -3) return 'Sur-friction UX'
  return 'Zone équilibre'
})

function formatSigned(val) {
  return val > 0 ? `+${val}` : String(val)
}

function handleReset() {
  emit('reset-endings')
  resetFeedback.value = true
  window.setTimeout(() => {
    resetFeedback.value = false
  }, 1800)
}
</script>

<template>
  <Transition name="modal-fade">
    <div
      v-if="open"
      class="demo-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Mode Démonstration & Debug"
      @click.self="emit('close')"
    >
      <div class="demo-modal__sheet">
        <header class="demo-modal__head">
          <div>
            <span class="demo-modal__tag">🛠️ MODE DÉMO • DEBUG</span>
            <h2 class="demo-modal__title">Panneau de contrôle</h2>
          </div>
          <button
            type="button"
            class="demo-modal__close"
            aria-label="Fermer le mode démo"
            @click="emit('close')"
          >
            ✕
          </button>
        </header>

        <div class="demo-modal__body">
          <!-- Live Hidden Gauges -->
          <section class="demo-section">
            <div class="demo-section__head">
              <h3>Jauges cachées (en direct)</h3>
              <span class="demo-pill">
                Parcours : {{ gameState.choices.join('') || '—' }}
              </span>
            </div>

            <div class="gauge-list">
              <!-- STA -->
              <div class="gauge-row">
                <div class="gauge-row__top">
                  <span>Stabilité (<code>STA</code>)</span>
                  <strong :class="{ 'is-danger': gauges.stabilite <= 1 }">
                    {{ gauges.stabilite }} / 9
                  </strong>
                </div>
                <div class="gauge-track">
                  <div
                    class="gauge-fill gauge-fill--sta"
                    :style="{ width: `${staPercent}%` }"
                  />
                </div>
              </div>

              <!-- SEC -->
              <div class="gauge-row">
                <div class="gauge-row__top">
                  <span>Sécurité (<code>SEC</code>)</span>
                  <strong :class="{ 'is-danger': gauges.securite <= 1 }">
                    {{ gauges.securite }} / 7
                  </strong>
                </div>
                <div class="gauge-track">
                  <div
                    class="gauge-fill gauge-fill--sec"
                    :style="{ width: `${secPercent}%` }"
                  />
                </div>
              </div>

              <!-- UXB (Bipolar) -->
              <div class="gauge-row">
                <div class="gauge-row__top">
                  <span>Expérience / Budget (<code>UXB</code>)</span>
                  <strong
                    :class="{
                      'is-ok': gauges.experience_budget >= -2 && gauges.experience_budget <= 2,
                      'is-warn': gauges.experience_budget <= -3 || gauges.experience_budget >= 3
                    }"
                  >
                    {{ formatSigned(gauges.experience_budget) }} ({{ uxbZoneLabel }})
                  </strong>
                </div>
                <div class="bipolar-track">
                  <div class="bipolar-track__sweetspot" />
                  <div class="bipolar-track__center" />
                  <span
                    class="bipolar-track__thumb"
                    :style="{ left: `${uxbPosition}%` }"
                  />
                </div>
                <div class="bipolar-legend">
                  <span>-6 Friction</span>
                  <span>0 Équilibre</span>
                  <span>+6 Coût</span>
                </div>
              </div>
            </div>

            <div class="state-meta">
              <span>Nœud : <code>{{ gameState.currentNodeId }}</code></span>
              <span v-if="gameState.crossings.act3">
                Pivot 3 : <code>{{ gameState.crossings.act3 }}</code>
              </span>
              <span v-if="gameState.crossings.act4">
                Pivot 4 : <code>{{ gameState.crossings.act4 }}</code>
              </span>
            </div>
          </section>

          <!-- Direct Jump to any of the 5 Endings -->
          <section class="demo-section">
            <div class="demo-section__head">
              <h3>Sauter vers une fin</h3>
              <span class="demo-pill">{{ unlockedEndings.length }} / 5 débloquées</span>
            </div>

            <div class="jump-grid">
              <button
                v-for="item in endings"
                :key="item.id"
                type="button"
                class="jump-btn"
                :class="{ 'is-unlocked': unlockedSet.has(item.id) }"
                @click="emit('jump-ending', item.id)"
              >
                <span class="jump-btn__emoji">{{ item.emoji }}</span>
                <span class="jump-btn__text">
                  <strong>Fin {{ item.number }} — {{ item.subtitle }}</strong>
                  <small>Chemin démo : {{ DEMO_ENDING_PATHS[item.id].join('') }}</small>
                </span>
                <span class="jump-btn__go">→</span>
              </button>
            </div>
          </section>

          <!-- Reset Progression -->
          <section class="demo-section">
            <button type="button" class="reset-btn" @click="handleReset">
              {{
                resetFeedback
                  ? '✓ Progression réinitialisée (0 / 5)'
                  : `🗑️ Réinitialiser les fins débloquées (${unlockedEndings.length}/5)`
              }}
            </button>
          </section>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.demo-modal {
  position: absolute;
  inset: 0;
  z-index: 60;
  background: rgba(3, 5, 12, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 12px;

  &__sheet {
    width: 100%;
    max-height: 88dvh;
    border-radius: $radius-lg;
    background: #101727;
    border: 1px solid rgba($accent-primary, 0.5);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__head {
    padding: 13px 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__tag {
    display: block;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.64rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #c4b5fd;
  }

  &__title {
    font-size: 1rem;
    font-weight: 800;
    color: $text-primary;
  }

  &__close {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: $bg-surface-card;
    color: $text-primary;
    font-size: 0.86rem;
    font-weight: 700;
    cursor: pointer;
  }

  &__body {
    padding: 12px 14px 16px;
    overflow-y: auto;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    h3 {
      font-size: 0.76rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: $text-secondary;
    }
  }
}

.demo-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.66rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: $radius-pill;
  background: rgba(255, 255, 255, 0.08);
  color: $text-primary;
}

.gauge-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 11px;
  border-radius: $radius-md;
  background: rgba($bg-surface, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.gauge-row {
  display: flex;
  flex-direction: column;
  gap: 5px;

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.76rem;
    color: $text-secondary;

    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: $text-primary;
    }

    strong {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: $text-primary;

      &.is-danger {
        color: #f87171;
      }

      &.is-warn {
        color: #fbbf24;
      }

      &.is-ok {
        color: #4ade80;
      }
    }
  }
}

.gauge-track {
  height: 7px;
  border-radius: $radius-pill;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.gauge-fill {
  height: 100%;
  border-radius: $radius-pill;
  transition: width $duration-base $ease-out-expo;

  &--sta {
    background: linear-gradient(90deg, #0ea5e9, #22c55e);
  }

  &--sec {
    background: linear-gradient(90deg, #8b5cf6, #38bdf8);
  }
}

.bipolar-track {
  position: relative;
  height: 8px;
  border-radius: $radius-pill;
  background: linear-gradient(90deg, #f59e0b 0%, #334155 34%, #334155 66%, #ef4444 100%);

  &__sweetspot {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 33.3%;
    width: 33.4%;
    background: rgba($status-ok, 0.45);
    border-radius: 3px;
  }

  &__center {
    position: absolute;
    top: -2px;
    bottom: -2px;
    left: 50%;
    width: 2px;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.55);
  }

  &__thumb {
    position: absolute;
    top: 50%;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: #ffffff;
    border: 2px solid $accent-primary;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.6);
    transition: left $duration-base $ease-spring;
  }
}

.bipolar-legend {
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.6rem;
  color: $text-muted;
}

.state-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.68rem;
  color: $text-muted;

  code {
    color: #7dd3fc;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
}

.jump-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jump-btn {
  appearance: none;
  width: 100%;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: $radius-md;
  background: $bg-surface-elevated;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: $text-primary;
  cursor: pointer;
  transition: border-color $duration-fast ease, transform $duration-fast ease;

  &:active {
    transform: scale(0.98);
  }

  &.is-unlocked {
    border-color: rgba($accent-primary, 0.45);
  }

  &__emoji {
    font-size: 1.05rem;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;

    strong {
      font-size: 0.78rem;
      line-height: 1.25;
    }

    small {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.64rem;
      color: $text-muted;
    }
  }

  &__go {
    color: $text-secondary;
    font-weight: 800;
  }
}

.reset-btn {
  width: 100%;
  min-height: 44px;
  border-radius: $radius-md;
  border: 1px solid rgba($status-critical, 0.5);
  background: rgba($status-critical, 0.14);
  color: #fecaca;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;

  &:active {
    transform: scale(0.98);
  }
}
</style>

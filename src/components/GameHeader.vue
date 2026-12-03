<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  act: {
    type: Number,
    default: 0
  },
  timestamp: {
    type: String,
    default: 'J-21'
  },
  decisionsMade: {
    type: Number,
    default: 0
  },
  totalDecisions: {
    type: Number,
    default: 4
  }
})

const emit = defineEmits(['home', 'open-demo'])

const tapCount = ref(0)
let tapTimer = null

function handleSecretTap() {
  tapCount.value += 1
  if (tapTimer) window.clearTimeout(tapTimer)

  if (tapCount.value >= 3) {
    tapCount.value = 0
    emit('open-demo')
    return
  }

  tapTimer = window.setTimeout(() => {
    tapCount.value = 0
  }, 850)
}

const TIMELINE_STEPS = [
  { id: 1, short: 'J-21', full: 'J-21' },
  { id: 2, short: 'J-10', full: 'J-10' },
  { id: 3, short: '09h45', full: 'Jour J - 09h45' },
  { id: 4, short: '10h05', full: 'Jour J - 10h05' },
  { id: 5, short: '09h00', full: 'Lendemain 09h00' }
]

// Act 0 (intro) maps to step 1 (J-21)
const activeStep = computed(() => Math.max(1, Math.min(5, props.act || 1)))
const currentMilestoneLabel = computed(
  () => TIMELINE_STEPS.find((s) => s.id === activeStep.value)?.full || props.timestamp
)
</script>

<template>
  <header class="game-header">
    <div class="game-header__row">
      <div class="game-header__left">
        <button
          type="button"
          class="home-btn"
          aria-label="Retour à l'accueil"
          title="Retour à l'accueil"
          @click="emit('home')"
        >
          ←
        </button>
        <button
          type="button"
          class="game-header__time"
          aria-label="Date actuelle de la mission"
          @click="handleSecretTap"
        >
          <span class="game-header__pulse" :class="{ 'is-crisis': activeStep === 4 }" />
          <span class="game-header__milestone">{{ currentMilestoneLabel }}</span>
        </button>
      </div>

      <!-- Mini Progress Gauge: 4 Decisions (Hidden gauges never shown!) -->
      <div class="decisions-meter" :aria-label="`${decisionsMade} décisions sur ${totalDecisions}`">
        <span class="decisions-meter__label">{{ decisionsMade }}/{{ totalDecisions }}</span>
        <div class="decisions-meter__bars">
          <span
            v-for="idx in totalDecisions"
            :key="idx"
            class="decisions-meter__bar"
            :class="{
              'is-done': idx <= decisionsMade,
              'is-next': idx === decisionsMade + 1 && activeStep <= 4
            }"
          />
        </div>
      </div>
    </div>

    <!-- Compact Temporal Milestone Track -->
    <nav class="timeline-track" aria-label="Progression temporelle">
      <div
        v-for="step in TIMELINE_STEPS"
        :key="step.id"
        class="timeline-track__step"
        :class="{
          'is-done': step.id < activeStep,
          'is-active': step.id === activeStep,
          'is-crisis': step.id === 4 && activeStep === 4
        }"
      >
        <span class="timeline-track__dot" />
        <span class="timeline-track__label">{{ step.short }}</span>
      </div>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.game-header {
  flex-shrink: 0;
  padding: 10px 14px 8px;
  background: rgba($bg-surface, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 20;

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  &__time {
    appearance: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: $radius-pill;
    background: $bg-surface-elevated;
    border: 1px solid rgba(255, 255, 255, 0.1);
    min-width: 0;
    cursor: pointer;
    user-select: none;
  }

  &__pulse {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: $color-mehdi;
    box-shadow: 0 0 8px rgba($color-mehdi, 0.8);

    &.is-crisis {
      background: $status-critical;
      box-shadow: 0 0 10px rgba($status-critical, 0.9);
      animation: pulseAlert 1.4s infinite;
    }
  }

  &__milestone {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.74rem;
    font-weight: 800;
    color: $text-primary;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.home-btn {
  appearance: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: $bg-surface-elevated;
  color: $text-secondary;
  font-size: 0.9rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color $duration-fast ease, color $duration-fast ease;

  &:active {
    background: $bg-surface-card;
    color: $text-primary;
  }
}

.decisions-meter {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  &__label {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.68rem;
    font-weight: 700;
    color: $text-secondary;
  }

  &__bars {
    display: flex;
    gap: 4px;
  }

  &__bar {
    width: 14px;
    height: 5px;
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.12);
    transition: background-color $duration-base ease, box-shadow $duration-base ease;

    &.is-done {
      background: linear-gradient(90deg, $color-clara, $color-sonia);
      box-shadow: 0 0 8px rgba($color-sonia, 0.45);
    }

    &.is-next {
      background: rgba($accent-primary, 0.48);
    }
  }
}

.timeline-track {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;

  &__step {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 3px;
      left: -50%;
      right: 50%;
      height: 2px;
      background: rgba(255, 255, 255, 0.1);
      z-index: 0;
    }

    &:first-child::before {
      display: none;
    }

    &.is-done::before,
    &.is-active::before {
      background: rgba($accent-primary, 0.65);
    }

    &.is-done .timeline-track__dot {
      background: $accent-primary;
    }

    &.is-active .timeline-track__dot {
      background: $color-clara;
      box-shadow: 0 0 8px rgba($color-clara, 0.85);
      transform: scale(1.25);
    }

    &.is-active .timeline-track__label {
      color: $text-primary;
      font-weight: 800;
    }

    &.is-crisis .timeline-track__dot {
      background: $status-critical;
      box-shadow: 0 0 10px rgba($status-critical, 0.9);
    }
  }

  &__dot {
    position: relative;
    z-index: 1;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.18);
    transition: all $duration-base ease;
  }

  &__label {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.62rem;
    font-weight: 600;
    color: $text-muted;
    white-space: nowrap;
  }
}
</style>

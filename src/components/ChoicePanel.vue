<script setup>
import { computed } from 'vue'

const props = defineProps({
  choice: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['select'])

const isUrgent = computed(() => props.choice.ui === 'CHOIX_BINAIRE_URGENCE')
</script>

<template>
  <section class="choice-panel" :class="{ 'is-urgent': isUrgent }">
    <header class="choice-panel__head">
      <span class="choice-panel__tag">
        {{ isUrgent ? '🚨 ' : '⚖️ ' }}{{ choice.contextLabel }}
      </span>
      <h3 class="choice-panel__prompt">{{ choice.prompt }}</h3>
    </header>

    <div class="choice-panel__options">
      <button
        v-for="opt in choice.options"
        :key="opt.key"
        type="button"
        class="choice-card"
        :class="`choice-card--${opt.key.toLowerCase()}`"
        @click="emit('select', opt.key)"
      >
        <span class="choice-card__badge">{{ opt.key }}</span>
        <span class="choice-card__body">
          <strong class="choice-card__label">{{ opt.label }}</strong>
          <span class="choice-card__summary">{{ opt.summary }}</span>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.choice-panel {
  flex-shrink: 0;
  padding: 12px 14px calc(14px + env(safe-area-inset-bottom));
  background: linear-gradient(180deg, rgba($bg-surface, 0.92) 0%, #070b14 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: fadeSlideUp $duration-base $ease-out-expo both;

  &.is-urgent {
    border-top-color: rgba($status-critical, 0.65);
    background: linear-gradient(180deg, rgba(69, 10, 10, 0.45) 0%, #09070f 100%);

    .choice-panel__tag {
      color: #fca5a5;
    }
  }

  &__head {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__tag {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #fde68a;
  }

  &__prompt {
    font-size: 0.88rem;
    font-weight: 700;
    color: $text-primary;
    line-height: 1.3;
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}

.choice-card {
  appearance: none;
  width: 100%;
  text-align: left;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 11px 12px;
  border-radius: $radius-md;
  background: $bg-surface-elevated;
  border: 1.5px solid rgba(255, 255, 255, 0.14);
  color: $text-primary;
  cursor: pointer;
  transition:
    transform $duration-fast $ease-spring,
    border-color $duration-fast ease,
    background-color $duration-fast ease;

  &:active {
    transform: scale(0.98);
  }

  &--a {
    border-color: rgba($color-mehdi, 0.45);
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.12), $bg-surface-elevated 70%);

    &:hover {
      border-color: $color-mehdi;
    }

    .choice-card__badge {
      background: $color-mehdi;
      color: #082f49;
    }
  }

  &--b {
    border-color: rgba($color-clara, 0.45);
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.12), $bg-surface-elevated 70%);

    &:hover {
      border-color: $color-clara;
    }

    .choice-card__badge {
      background: $color-clara;
      color: #451a03;
    }
  }

  &__badge {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.82rem;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__label {
    font-size: 0.86rem;
    font-weight: 800;
    color: $text-primary;
    line-height: 1.28;
  }

  &__summary {
    font-size: 0.75rem;
    color: $text-secondary;
    line-height: 1.38;
  }
}
</style>

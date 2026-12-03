<script setup>
defineProps({
  decision: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <aside class="feedback-flash" :class="`feedback-flash--${decision.tone || 'info'}`">
    <div class="feedback-flash__top">
      <span class="feedback-flash__channel">{{ decision.channel }}</span>
      <span class="feedback-flash__time">{{ decision.timestamp }}</span>
    </div>
    <strong class="feedback-flash__headline">
      ✓ Arbitrage validé : {{ decision.label }}
    </strong>
    <p class="feedback-flash__sub">{{ decision.subtext }}</p>
  </aside>
</template>

<style scoped lang="scss">
.feedback-flash {
  padding: 12px 14px;
  border-radius: $radius-md;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.22), rgba(15, 23, 42, 0.94));
  border: 1.5px solid rgba($accent-primary, 0.55);
  display: flex;
  flex-direction: column;
  gap: 5px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
  animation: notificationDrop $duration-base $ease-spring both;

  &--urgent {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.24), rgba(15, 23, 42, 0.95));
    border-color: rgba($status-critical, 0.7);
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__channel {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    color: #c4b5fd;
    text-transform: uppercase;
  }

  &__time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.66rem;
    color: $text-secondary;
  }

  &__headline {
    font-size: 0.88rem;
    font-weight: 800;
    color: $text-primary;
    line-height: 1.3;
  }

  &__sub {
    font-size: 0.76rem;
    color: $text-secondary;
    line-height: 1.4;
  }
}
</style>

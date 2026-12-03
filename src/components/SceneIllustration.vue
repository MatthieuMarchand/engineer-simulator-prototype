<script setup>
import { computed } from 'vue'
import { getSceneIllustration } from '@/assets/illustrationMap'

const props = defineProps({
  scene: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: ''
  },
  aspect: {
    type: String,
    default: 'banner',
    validator: (v) => ['banner', 'tall', 'compact'].includes(v)
  },
  showCaption: {
    type: Boolean,
    default: true
  },
  ambientGlow: {
    type: Boolean,
    default: true
  }
})

const illustration = computed(() => getSceneIllustration(props.scene))
const resolvedBadge = computed(() => props.badge || illustration.value.badge)
const resolvedTitle = computed(() => props.title || illustration.value.title)
const resolvedSubtitle = computed(() => props.subtitle || illustration.value.subtitle)
</script>

<template>
  <figure
    class="scene-illustration"
    :class="[
      `scene-illustration--${aspect}`,
      { 'has-glow': ambientGlow }
    ]"
    :style="{ '--scene-accent': illustration.accent }"
  >
    <div class="scene-illustration__viewport">
      <Transition name="scene-fade" mode="out-in">
        <img
          :key="illustration.id"
          class="scene-illustration__img"
          :src="illustration.src"
          :alt="`${resolvedTitle} — ${resolvedSubtitle}`"
          draggable="false"
        />
      </Transition>

      <div class="scene-illustration__scrim" aria-hidden="true" />

      <div v-if="resolvedBadge" class="scene-illustration__badge">
        <span class="scene-illustration__dot" aria-hidden="true" />
        <span>{{ resolvedBadge }}</span>
      </div>

      <figcaption v-if="showCaption" class="scene-illustration__caption">
        <h2 class="scene-illustration__title">{{ resolvedTitle }}</h2>
        <p v-if="resolvedSubtitle" class="scene-illustration__subtitle">
          {{ resolvedSubtitle }}
        </p>
      </figcaption>
    </div>
  </figure>
</template>

<style scoped lang="scss">
.scene-illustration {
  --scene-accent: #{$accent-primary};

  position: relative;
  width: 100%;
  margin: 0;
  user-select: none;

  &__viewport {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: $radius-lg;
    background-color: $bg-surface-elevated;
    border: 1px solid rgba(255, 255, 255, 0.12);
    aspect-ratio: 800 / 420;
  }

  &--compact .scene-illustration__viewport {
    aspect-ratio: 16 / 7;
    border-radius: $radius-md;
  }

  &--tall .scene-illustration__viewport {
    aspect-ratio: 4 / 3;
  }

  &.has-glow .scene-illustration__viewport {
    box-shadow:
      0 14px 36px rgba(0, 0, 0, 0.5),
      0 0 28px color-mix(in srgb, var(--scene-accent) 22%, transparent);
    border-color: color-mix(in srgb, var(--scene-accent) 42%, rgba(255, 255, 255, 0.12));
  }

  &__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__scrim {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba($bg-surface, 0.25) 0%,
      rgba($bg-surface, 0) 38%,
      rgba($bg-surface, 0.86) 100%
    );
  }

  &__badge {
    position: absolute;
    top: 10px;
    left: 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: $radius-pill;
    background: rgba($bg-surface, 0.82);
    backdrop-filter: blur(8px);
    border: 1px solid color-mix(in srgb, var(--scene-accent) 55%, transparent);
    color: $text-primary;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.06em;
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--scene-accent);
    box-shadow: 0 0 8px var(--scene-accent);
  }

  &__caption {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__title {
    font-size: 0.98rem;
    font-weight: 800;
    color: $text-primary;
    line-height: 1.2;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
  }

  &__subtitle {
    font-size: 0.76rem;
    color: $text-secondary;
    line-height: 1.25;
  }
}

.scene-fade-enter-active,
.scene-fade-leave-active {
  transition:
    opacity $duration-base $ease-out-expo,
    transform $duration-base $ease-out-expo;
}

.scene-fade-enter-from {
  opacity: 0;
  transform: scale(1.03);
}

.scene-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>

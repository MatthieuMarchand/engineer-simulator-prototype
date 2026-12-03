<script setup>
import { computed } from 'vue'
import { getCharacterAvatar } from '@/assets/illustrationMap'

const props = defineProps({
  character: {
    type: String,
    required: true,
    validator: (v) => ['clara', 'mehdi', 'sonia'].includes(String(v).toLowerCase())
  },
  mood: {
    type: String,
    default: 'neutre'
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  },
  shape: {
    type: String,
    default: 'rounded',
    validator: (v) => ['circle', 'rounded', 'card'].includes(v)
  },
  speaking: {
    type: Boolean,
    default: false
  },
  showBadge: {
    type: Boolean,
    default: false
  }
})

const avatar = computed(() => getCharacterAvatar(props.character, props.mood))
const transitionKey = computed(() => `${avatar.value.id}-${avatar.value.mood}`)
</script>

<template>
  <figure
    class="character-avatar"
    :class="[
      `character-avatar--${size}`,
      `character-avatar--${shape}`,
      { 'is-speaking': speaking }
    ]"
    :style="{ '--char-accent': avatar.accent }"
  >
    <div class="character-avatar__frame">
      <Transition name="avatar-swap" mode="out-in">
        <img
          :key="transitionKey"
          class="character-avatar__img"
          :src="avatar.src"
          :alt="`${avatar.name} — ${avatar.mood}`"
          draggable="false"
        />
      </Transition>
    </div>

    <figcaption v-if="showBadge" class="character-avatar__badge">
      <span class="character-avatar__name">{{ avatar.name }}</span>
      <span class="character-avatar__mood">{{ avatar.mood }}</span>
    </figcaption>
  </figure>
</template>

<style scoped lang="scss">
.character-avatar {
  --char-accent: #{$accent-primary};

  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 0;
  flex-shrink: 0;
  user-select: none;

  &__frame {
    position: relative;
    overflow: hidden;
    background-color: $bg-surface-elevated;
    border: 2px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.38);
    transition:
      border-color $duration-base $ease-out-expo,
      box-shadow $duration-base $ease-out-expo,
      transform $duration-base $ease-spring;
  }

  &__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  // Sizes
  &--sm .character-avatar__frame {
    width: 48px;
    height: 48px;
  }

  &--md .character-avatar__frame {
    width: 72px;
    height: 72px;
  }

  &--lg .character-avatar__frame {
    width: 108px;
    height: 108px;
  }

  &--xl .character-avatar__frame {
    width: 148px;
    height: 148px;
  }

  // Shapes
  &--circle .character-avatar__frame {
    border-radius: 50%;
  }

  &--rounded .character-avatar__frame {
    border-radius: $radius-md;
  }

  &--card .character-avatar__frame {
    border-radius: $radius-lg;
  }

  // Active speaker highlight
  &.is-speaking {
    .character-avatar__frame {
      border-color: var(--char-accent);
      box-shadow:
        0 0 0 3px color-mix(in srgb, var(--char-accent) 28%, transparent),
        0 10px 26px rgba(0, 0, 0, 0.48);
      transform: translateY(-2px);
    }
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 9px;
    border-radius: $radius-pill;
    background: rgba($bg-surface-card, 0.92);
    border: 1px solid color-mix(in srgb, var(--char-accent) 45%, transparent);
    font-size: 0.72rem;
    line-height: 1.3;
  }

  &__name {
    font-weight: 700;
    color: var(--char-accent);
  }

  &__mood {
    color: $text-secondary;
    text-transform: capitalize;
  }
}

.avatar-swap-enter-active,
.avatar-swap-leave-active {
  transition:
    opacity $duration-fast $ease-out-expo,
    transform $duration-fast $ease-out-expo;
}

.avatar-swap-enter-from {
  opacity: 0;
  transform: scale(0.95);
}

.avatar-swap-leave-to {
  opacity: 0;
  transform: scale(1.03);
}
</style>

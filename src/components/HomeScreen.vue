<script setup>
import { ref, computed } from 'vue'
import SceneIllustration from '@/components/SceneIllustration.vue'
import CharacterAvatar from '@/components/CharacterAvatar.vue'
import { getAllEndingsMeta } from '@/engine/gameEngine'

const props = defineProps({
  unlockedEndings: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['start', 'open-demo'])

const showCollection = ref(false)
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
const allEndings = getAllEndingsMeta()
const unlockedSet = computed(() => new Set(props.unlockedEndings))
const unlockedCount = computed(() => props.unlockedEndings.length)
</script>

<template>
  <section class="home-screen">
    <div class="mobile-scroll-area home-screen__scroll">
      <!-- Top Bar: Mission Tag + Discreet Endings Badge -->
      <header class="home-screen__topbar">
        <button type="button" class="home-screen__eyebrow" @click="handleSecretTap">
          SIMULATEUR D’INGÉNIERIE
        </button>
        <button
          type="button"
          class="endings-pill"
          :class="{ 'is-complete': unlockedCount === 5 }"
          @click="showCollection = !showCollection"
        >
          <span class="endings-pill__dot" aria-hidden="true" />
          <span>{{ unlockedCount }} / 5 fins découvertes</span>
        </button>
      </header>

      <!-- Optional Expandable Collection Drawer -->
      <Transition name="fade-slide">
        <div v-if="showCollection" class="collection-drawer">
          <div class="collection-drawer__head">
            <strong>Collection des fins</strong>
            <span>{{ unlockedCount }}/5</span>
          </div>
          <ul class="collection-drawer__list">
            <li
              v-for="ending in allEndings"
              :key="ending.id"
              class="collection-drawer__item"
              :class="{ 'is-unlocked': unlockedSet.has(ending.id) }"
            >
              <span class="collection-drawer__emoji">
                {{ unlockedSet.has(ending.id) ? ending.emoji : '🔒' }}
              </span>
              <div class="collection-drawer__meta">
                <span class="collection-drawer__title">
                  {{ unlockedSet.has(ending.id) ? ending.subtitle : `Fin n°${ending.number} — Verrouillée` }}
                </span>
                <span class="collection-drawer__sub">
                  {{ unlockedSet.has(ending.id) ? ending.title : 'Tente un nouvel arbitrage pour la débloquer' }}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </Transition>

      <!-- Hero Cover Illustration -->
      <div class="home-screen__cover">
        <SceneIllustration
          scene="act1-bureau-j21"
          badge="J-21 • HORIZON SOUND"
          title="HORIZON SOUND : J-21"
          subtitle="Billetterie en ligne • 4 arbitrages décisifs"
          aspect="banner"
        />
      </div>

      <!-- Title & Hook -->
      <div class="home-screen__hero">
        <h1 class="home-screen__title" @click="handleSecretTap">Horizon Sound</h1>
        <p class="home-screen__subtitle">
          80 000 billets. 10h00 pile. Serez-vous à la hauteur&nbsp;?
        </p>
        <p class="home-screen__pitch">
          Pilote le lancement de la billetterie face à 200 000 fans, des bots de revente et un
          budget verrouillé à 15 000 €.
        </p>
      </div>

      <!-- The 3 Team Members Strip -->
      <div class="team-strip" aria-label="Votre équipe">
        <div class="team-strip__member">
          <CharacterAvatar character="clara" mood="neutre" size="sm" shape="circle" />
          <span class="team-strip__name" style="color: #f59e0b">Clara</span>
          <span class="team-strip__role">Budget</span>
        </div>
        <div class="team-strip__member">
          <CharacterAvatar character="mehdi" mood="concentre" size="sm" shape="circle" />
          <span class="team-strip__name" style="color: #38bdf8">Mehdi</span>
          <span class="team-strip__role">Tech &amp; Sécu</span>
        </div>
        <div class="team-strip__member">
          <CharacterAvatar character="sonia" mood="ravie" size="sm" shape="circle" />
          <span class="team-strip__name" style="color: #ec4899">Sonia</span>
          <span class="team-strip__role">Expérience</span>
        </div>
      </div>

      <!-- Key Mission Chips -->
      <div class="mission-chips">
        <span class="mission-chip">⏱ 4–6 min</span>
        <span class="mission-chip">🎯 4 décisions</span>
        <span class="mission-chip">🚀 5 fins</span>
      </div>
    </div>

    <!-- Bottom Fixed CTA -->
    <footer class="home-screen__footer">
      <button type="button" class="cta-primary" @click="emit('start')">
        <span>Lancer la mission</span>
        <span class="cta-primary__arrow" aria-hidden="true">→</span>
      </button>
    </footer>
  </section>
</template>

<style scoped lang="scss">
.home-screen {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.22) 0%, transparent 55%);

  &__scroll {
    padding: $space-md $space-md $space-lg;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__eyebrow {
    appearance: none;
    border: none;
    background: transparent;
    padding: 4px 0;
    cursor: pointer;
    user-select: none;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: $text-muted;
  }

  &__cover {
    width: 100%;
  }

  &__hero {
    display: flex;
    flex-direction: column;
    gap: 8px;
    text-align: center;
    padding: 0 4px;
  }

  &__title {
    font-size: 1.75rem;
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1.1;
    background: linear-gradient(120deg, #ffffff 15%, #fde68a 65%, #fb7185 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  &__subtitle {
    font-size: 1rem;
    font-weight: 700;
    color: $text-primary;
    line-height: 1.35;
  }

  &__pitch {
    font-size: 0.85rem;
    color: $text-secondary;
    line-height: 1.5;
  }

  &__footer {
    flex-shrink: 0;
    padding: 12px $space-md calc(16px + env(safe-area-inset-bottom));
    background: linear-gradient(180deg, rgba($bg-surface, 0) 0%, $bg-surface 28%);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }
}

.endings-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: $radius-pill;
  background: rgba($bg-surface-card, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: $text-secondary;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    border-color $duration-fast ease,
    color $duration-fast ease,
    transform $duration-fast ease;

  &:active {
    transform: scale(0.96);
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: $color-clara;
    box-shadow: 0 0 8px rgba($color-clara, 0.7);
  }

  &.is-complete {
    border-color: rgba($status-ok, 0.6);
    color: #bbf7d0;

    .endings-pill__dot {
      background: $status-ok;
      box-shadow: 0 0 8px rgba($status-ok, 0.8);
    }
  }
}

.collection-drawer {
  padding: 12px;
  border-radius: $radius-md;
  background: $bg-surface-elevated;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__head {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    color: $text-secondary;
  }

  &__list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 9px;
    border-radius: $radius-sm;
    background: rgba(255, 255, 255, 0.03);
    opacity: 0.6;

    &.is-unlocked {
      opacity: 1;
      background: rgba($accent-primary, 0.12);
      border: 1px solid rgba($accent-primary, 0.25);
    }
  }

  &__emoji {
    font-size: 1rem;
    flex-shrink: 0;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  &__title {
    font-size: 0.78rem;
    font-weight: 700;
    color: $text-primary;
  }

  &__sub {
    font-size: 0.7rem;
    color: $text-secondary;
  }
}

.team-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 12px 10px;
  border-radius: $radius-lg;
  background: rgba($bg-surface-elevated, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);

  &__member {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    text-align: center;
  }

  &__name {
    font-size: 0.78rem;
    font-weight: 800;
  }

  &__role {
    font-size: 0.68rem;
    color: $text-secondary;
  }
}

.mission-chips {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.mission-chip {
  padding: 5px 11px;
  border-radius: $radius-pill;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  font-size: 0.74rem;
  font-weight: 600;
  color: $text-secondary;
}

.cta-primary {
  width: 100%;
  min-height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: $radius-md;
  background: linear-gradient(135deg, #f59e0b 0%, #ec4899 58%, #8b5cf6 100%);
  color: #ffffff;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(236, 72, 153, 0.35);
  transition:
    transform $duration-fast $ease-spring,
    box-shadow $duration-fast ease;

  &:active {
    transform: scale(0.97);
    box-shadow: 0 5px 14px rgba(236, 72, 153, 0.3);
  }

  &__arrow {
    font-size: 1.15rem;
    transition: transform $duration-fast ease;
  }
}
</style>

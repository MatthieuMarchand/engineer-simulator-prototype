<script setup>
import { computed } from 'vue'
import CharacterAvatar from '@/components/CharacterAvatar.vue'
import { inferCharacterMood } from '@/assets/illustrationMap'

const props = defineProps({
  block: {
    type: Object,
    required: true
  },
  isLatest: {
    type: Boolean,
    default: false
  }
})

const speakerMood = computed(() => {
  if (!props.block.speaker) return 'neutre'
  return inferCharacterMood(
    props.block.speaker,
    props.block.stageDirection || '',
    props.block.text || ''
  )
})

const speakerColor = computed(() => {
  const map = {
    clara: '#f59e0b',
    mehdi: '#38bdf8',
    sonia: '#ec4899'
  }
  return props.block.character?.color || map[props.block.speaker] || '#8b5cf6'
})

const speakerName = computed(() => {
  if (props.block.character?.firstName) return props.block.character.firstName
  if (!props.block.speaker) return ''
  return props.block.speaker.charAt(0).toUpperCase() + props.block.speaker.slice(1)
})

const isTelemetryCard = computed(() =>
  ['FICHE_MISSION', 'DASHBOARD', 'DASHBOARD_WAR_ROOM', 'LOGS_ALERTE'].includes(props.block.ui)
)
</script>

<template>
  <article class="msg-block" :class="`msg-block--${block.ui.toLowerCase()}`">
    <!-- DIALOGUE BUBBLE -->
    <div
      v-if="block.ui === 'DIALOGUE'"
      class="dialogue"
      :style="{ '--speaker-color': speakerColor }"
    >
      <CharacterAvatar
        :character="block.speaker"
        :mood="speakerMood"
        size="sm"
        shape="rounded"
        :speaking="isLatest"
      />
      <div class="dialogue__bubble">
        <div class="dialogue__head">
          <strong class="dialogue__name">{{ speakerName }}</strong>
          <span v-if="block.timestamp" class="dialogue__time">{{ block.timestamp }}</span>
        </div>
        <p v-if="block.stageDirection" class="dialogue__stage">
          {{ block.stageDirection }}
        </p>
        <p class="dialogue__text">{{ block.text }}</p>
      </div>
    </div>

    <!-- NARRATION -->
    <div v-else-if="block.ui === 'NARRATION'" class="narration">
      <p class="narration__text">{{ block.text }}</p>
    </div>

    <!-- PUSH NOTIFICATION / MORNING NOTIFICATION -->
    <div
      v-else-if="block.ui === 'NOTIFICATION' || block.ui === 'NOTIFICATION_MATIN'"
      class="push-notif"
    >
      <div class="push-notif__head">
        <span class="push-notif__icon" aria-hidden="true">🔔</span>
        <strong class="push-notif__source">{{ block.source }}</strong>
        <span v-if="block.timestamp" class="push-notif__time">{{ block.timestamp }}</span>
      </div>
      <p class="push-notif__text">{{ block.text }}</p>
    </div>

    <!-- INSTAGRAM / URGENT ALERT NOTIFICATION -->
    <div v-else-if="block.ui === 'NOTIFICATION_ALERTE'" class="alert-notif">
      <div class="alert-notif__head">
        <span class="alert-notif__pill">EN DIRECT</span>
        <strong class="alert-notif__source">{{ block.source }}</strong>
      </div>
      <p class="alert-notif__text">{{ block.text }}</p>
    </div>

    <!-- CRISIS BANNER -->
    <div v-else-if="block.ui === 'ALERTE_CRISE'" class="crisis-banner">
      <span class="crisis-banner__icon" aria-hidden="true">⚠️</span>
      <span class="crisis-banner__title">{{ block.title }}</span>
    </div>

    <!-- VIDEO CALL HEADER -->
    <div v-else-if="block.ui === 'VISIO_EQUIPE'" class="visio-bar">
      <div class="visio-bar__avatars">
        <CharacterAvatar
          v-for="p in block.participants"
          :key="p"
          :character="p"
          mood="neutre"
          size="sm"
          shape="circle"
        />
      </div>
      <div class="visio-bar__info">
        <span class="visio-bar__live">
          <span class="visio-bar__dot" />
          VISIO ÉQUIPE
        </span>
        <strong class="visio-bar__title">{{ block.title }}</strong>
      </div>
    </div>

    <!-- SLACK / CHAT PRO CHANNEL DIVIDER -->
    <div v-else-if="block.ui === 'CHAT_PRO'" class="chat-divider">
      <span class="chat-divider__channel">{{ block.channel }}</span>
      <span class="chat-divider__meta">{{ block.timestamp || block.title }}</span>
    </div>

    <!-- TELEMETRY / DASHBOARD / MISSION BRIEF / SECURITY LOGS -->
    <div
      v-else-if="isTelemetryCard"
      class="telemetry-card"
      :class="{
        'telemetry-card--alert': block.ui === 'LOGS_ALERTE',
        'telemetry-card--warroom': block.ui === 'DASHBOARD_WAR_ROOM'
      }"
    >
      <div class="telemetry-card__head">
        <span class="telemetry-card__dot" aria-hidden="true" />
        <strong class="telemetry-card__title">{{ block.title }}</strong>
      </div>
      <ul class="telemetry-card__list">
        <li v-for="(metric, idx) in block.metrics" :key="idx" class="telemetry-card__row">
          <span class="telemetry-card__label">{{ metric.label }}</span>
          <span class="telemetry-card__value" :class="`is-${metric.status || 'neutral'}`">
            {{ metric.value }}
          </span>
        </li>
      </ul>
    </div>

    <!-- TIME SKIP / LAUNCH COUNTDOWN -->
    <div v-else-if="block.ui === 'COMPTE_A_REBOURS'" class="countdown-strip">
      <span class="countdown-strip__label">{{ block.label }}</span>
      <div class="countdown-strip__steps">
        <template v-for="(step, idx) in block.steps" :key="step">
          <span class="countdown-strip__step" :class="{ 'is-last': idx === block.steps.length - 1 }">
            {{ step }}
          </span>
          <span v-if="idx < block.steps.length - 1" class="countdown-strip__arrow">→</span>
        </template>
      </div>
    </div>

    <!-- LIVE EXECUTION TICKER -->
    <div v-else-if="block.ui === 'LIVE_TICKER'" class="live-ticker">
      <span class="live-ticker__dot" />
      <span class="live-ticker__title">{{ block.title }}</span>
    </div>

    <!-- 503 RED CRASH SCREEN -->
    <div v-else-if="block.ui === 'ECRAN_ROUGE'" class="crash-card">
      <strong class="crash-card__code">{{ block.title }}</strong>
      <p class="crash-card__text">{{ block.text }}</p>
    </div>

    <!-- VOICE MESSAGE (EPILOGUE) -->
    <div
      v-else-if="block.ui === 'MESSAGE_VOCAL'"
      class="voice-note"
      :style="{ '--speaker-color': speakerColor }"
    >
      <div class="voice-note__top">
        <CharacterAvatar :character="block.speaker" :mood="speakerMood" size="sm" shape="circle" />
        <div class="voice-note__player">
          <div class="voice-note__meta">
            <strong>Message vocal — {{ speakerName }}</strong>
            <span>{{ block.duration }}</span>
          </div>
          <div class="voice-note__wave" aria-hidden="true">
            <span v-for="bar in 18" :key="bar" :style="{ height: `${30 + ((bar * 37) % 65)}%` }" />
          </div>
        </div>
      </div>
      <p class="voice-note__transcript">« {{ block.text }} »</p>
    </div>
  </article>
</template>

<style scoped lang="scss">
.msg-block {
  width: 100%;
  min-width: 0;
  animation: fadeSlideUp 320ms $ease-out-expo both;

  &--dialogue {
    animation: bubblePopIn 340ms $ease-spring both;
  }

  &--notification,
  &--notification_matin,
  &--notification_alerte,
  &--alerte_crise {
    animation: notificationDrop 360ms $ease-spring both;
  }
}

.dialogue {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;

  &__bubble {
    flex: 1;
    min-width: 0;
    padding: 10px 13px;
    border-radius: 4px $radius-md $radius-md $radius-md;
    background: $bg-surface-elevated;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-left: 3px solid var(--speaker-color);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.24);
  }

  &__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 3px;
  }

  &__name {
    font-size: 0.8rem;
    font-weight: 800;
    color: var(--speaker-color);
  }

  &__time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.65rem;
    color: $text-muted;
  }

  &__stage {
    font-size: 0.74rem;
    font-style: italic;
    color: $text-muted;
    margin-bottom: 4px;
    line-height: 1.3;
  }

  &__text {
    font-size: 0.9rem;
    line-height: 1.48;
    color: $text-primary;
    overflow-wrap: break-word;
  }
}

.narration {
  padding: 12px 14px;
  border-radius: $radius-md;
  background: linear-gradient(135deg, rgba($accent-primary, 0.14), rgba($bg-surface-card, 0.85));
  border: 1px solid rgba($accent-primary, 0.3);
  text-align: center;

  &__text {
    font-size: 0.88rem;
    line-height: 1.5;
    color: #ede9fe;
    font-weight: 500;
  }
}

.push-notif {
  padding: 11px 13px;
  border-radius: $radius-md;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.32);

  &__head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 5px;
    flex-wrap: wrap;
  }

  &__icon {
    font-size: 0.82rem;
  }

  &__source {
    font-size: 0.74rem;
    font-weight: 800;
    color: #fde68a;
    flex: 1;
    min-width: 0;
  }

  &__time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.65rem;
    color: $text-muted;
  }

  &__text {
    font-size: 0.85rem;
    line-height: 1.45;
    color: $text-primary;
    overflow-wrap: break-word;
  }
}

.alert-notif {
  padding: 12px 14px;
  border-radius: $radius-md;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.24), rgba(239, 68, 68, 0.24));
  border: 1.5px solid rgba(251, 113, 133, 0.7);
  box-shadow: 0 8px 24px rgba(239, 68, 68, 0.25);

  &__head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
  }

  &__pill {
    padding: 2px 7px;
    border-radius: 5px;
    background: $status-critical;
    color: #ffffff;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.64rem;
    font-weight: 900;
    flex-shrink: 0;
  }

  &__source {
    font-size: 0.76rem;
    color: #ffe4e6;
  }

  &__text {
    font-size: 0.88rem;
    font-weight: 600;
    line-height: 1.45;
    color: #ffffff;
  }
}

.crisis-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: $radius-md;
  background: rgba($status-critical, 0.2);
  border: 1px solid rgba($status-critical, 0.75);
  color: #fecaca;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.72rem;
  font-weight: 800;
  text-align: center;
  animation: pulseAlert 1.8s infinite;
}

.visio-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: $radius-md;
  background: rgba($bg-surface-card, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.1);

  &__avatars {
    display: flex;
    align-items: center;
    flex-shrink: 0;

    :deep(.character-avatar) {
      margin-left: -10px;

      &:first-child {
        margin-left: 0;
      }

      .character-avatar__frame {
        width: 34px;
        height: 34px;
      }
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  &__live {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.64rem;
    font-weight: 800;
    color: #86efac;
  }

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: $status-ok;
    box-shadow: 0 0 6px $status-ok;
  }

  &__title {
    font-size: 0.8rem;
    color: $text-primary;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.chat-divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 12px;
  border-radius: $radius-pill;
  background: rgba($color-mehdi, 0.12);
  border: 1px solid rgba($color-mehdi, 0.3);

  &__channel {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.74rem;
    font-weight: 800;
    color: #7dd3fc;
  }

  &__meta {
    font-size: 0.68rem;
    color: $text-secondary;
  }
}

.telemetry-card {
  padding: 12px 13px;
  border-radius: $radius-md;
  background: #0b1222;
  border: 1px solid rgba($color-mehdi, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);

  &--alert {
    border-color: rgba($status-critical, 0.65);
    background: linear-gradient(180deg, rgba(69, 10, 10, 0.55), #0b1222);

    .telemetry-card__dot {
      background: $status-critical;
    }
  }

  &--warroom {
    border-color: rgba($accent-primary, 0.55);
  }

  &__head {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 10px;
    padding-bottom: 7px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: $color-mehdi;
    flex-shrink: 0;
  }

  &__title {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: $text-primary;
  }

  &__list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  &__row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    font-size: 0.78rem;
  }

  &__label {
    color: $text-secondary;
    flex-shrink: 1;
  }

  &__value {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 700;
    text-align: right;
    color: $text-primary;

    &.is-ok {
      color: #4ade80;
    }

    &.is-warning {
      color: #fbbf24;
    }

    &.is-critical {
      color: #f87171;
    }
  }
}

.countdown-strip {
  padding: 10px 12px;
  border-radius: $radius-md;
  background: linear-gradient(90deg, rgba(139, 92, 246, 0.18), rgba(236, 72, 153, 0.16));
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;

  &__label {
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $text-secondary;
    font-weight: 700;
  }

  &__steps {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.75rem;
    font-weight: 800;
    color: $text-secondary;
  }

  &__step.is-last {
    color: #fde047;
  }

  &__arrow {
    color: $text-muted;
  }
}

.live-ticker {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: $radius-pill;
  background: rgba($color-mehdi, 0.16);
  border: 1px solid rgba($color-mehdi, 0.45);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.72rem;
  font-weight: 800;
  color: #e0f2fe;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: $status-critical;
    animation: pulseAlert 1.2s infinite;
  }
}

.crash-card {
  padding: 16px 14px;
  border-radius: $radius-md;
  background: linear-gradient(135deg, #450a0a, #7f1d1d);
  border: 2px solid #ef4444;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;

  &__code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.95rem;
    font-weight: 900;
    color: #ffffff;
  }

  &__text {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.76rem;
    color: #fecaca;
  }
}

.voice-note {
  padding: 12px 13px;
  border-radius: $radius-md;
  background: $bg-surface-elevated;
  border: 1px solid color-mix(in srgb, var(--speaker-color) 42%, transparent);
  display: flex;
  flex-direction: column;
  gap: 9px;

  &__top {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__player {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.74rem;

    strong {
      color: var(--speaker-color);
    }

    span {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: $text-muted;
    }
  }

  &__wave {
    display: flex;
    align-items: center;
    gap: 3px;
    height: 20px;

    span {
      flex: 1;
      border-radius: 2px;
      background: color-mix(in srgb, var(--speaker-color) 70%, white);
      opacity: 0.8;
    }
  }

  &__transcript {
    font-size: 0.86rem;
    font-style: italic;
    line-height: 1.48;
    color: $text-primary;
  }
}
</style>

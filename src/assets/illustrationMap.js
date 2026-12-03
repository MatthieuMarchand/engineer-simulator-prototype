// Static ES imports ensure Vite inlines/hashes all SVGs cleanly for production builds
import claraNeutre from './characters/clara-neutre.svg'
import claraEnthousiaste from './characters/clara-enthousiaste.svg'
import claraTendue from './characters/clara-tendue.svg'

import mehdiNeutre from './characters/mehdi-neutre.svg'
import mehdiConcentre from './characters/mehdi-concentre.svg'
import mehdiAlerte from './characters/mehdi-alerte.svg'

import soniaNeutre from './characters/sonia-neutre.svg'
import soniaRavie from './characters/sonia-ravie.svg'
import soniaPanique from './characters/sonia-panique.svg'

import act1Bureau from './scenes/act1-bureau-j21.svg'
import act2Securite from './scenes/act2-securite-j10.svg'
import act3WarRoom from './scenes/act3-warroom-0945.svg'
import act4Crise from './scenes/act4-crise-1005.svg'

import fin1Erreur503 from './scenes/fin1-erreur-503.svg'
import fin2Scalpers from './scenes/fin2-scalpers.svg'
import fin3FactureCloud from './scenes/fin3-facture-cloud.svg'
import fin4FileAttente from './scenes/fin4-file-attente.svg'
import fin5SoldOut from './scenes/fin5-sold-out.svg'

export const CHARACTER_AVATARS = {
  clara: {
    id: 'clara',
    name: 'Clara',
    role: 'Directrice du festival',
    accent: '#f59e0b',
    moods: {
      neutre: claraNeutre,
      enthousiaste: claraEnthousiaste,
      tendue: claraTendue
    }
  },
  mehdi: {
    id: 'mehdi',
    name: 'Mehdi',
    role: 'Développeur senior',
    accent: '#38bdf8',
    moods: {
      neutre: mehdiNeutre,
      concentre: mehdiConcentre,
      alerte: mehdiAlerte
    }
  },
  sonia: {
    id: 'sonia',
    name: 'Sonia',
    role: 'Resp. Communication',
    accent: '#ec4899',
    moods: {
      neutre: soniaNeutre,
      ravie: soniaRavie,
      panique: soniaPanique
    }
  }
}

export const SCENE_ILLUSTRATIONS = {
  'act1-bureau-j21': {
    id: 'act1-bureau-j21',
    category: 'act',
    badge: 'J-21',
    title: 'Bureau de l’agence',
    subtitle: 'Briefing & choix d’architecture',
    accent: '#f59e0b',
    src: act1Bureau
  },
  'act2-securite-j10': {
    id: 'act2-securite-j10',
    category: 'act',
    badge: 'J-10',
    title: 'Dashboard Sécurité',
    subtitle: 'Alerte bots & scalpers',
    accent: '#38bdf8',
    src: act2Securite
  },
  'act3-warroom-0945': {
    id: 'act3-warroom-0945',
    category: 'act',
    badge: '09h45',
    title: 'War Room — T-15 min',
    subtitle: 'Écrans de monitoring pré-ouverture',
    accent: '#8b5cf6',
    src: act3WarRoom
  },
  'act4-crise-1005': {
    id: 'act4-crise-1005',
    category: 'act',
    badge: '10h05',
    title: 'Crise en direct',
    subtitle: 'Vague Instagram +180 000 mobiles',
    accent: '#ef4444',
    src: act4Crise
  },
  'fin1-erreur-503': {
    id: 'fin1-erreur-503',
    category: 'ending',
    badge: 'FIN 1/5',
    title: 'Erreur 503 : Horizon Out',
    subtitle: 'Le Crash au Décollage',
    accent: '#ef4444',
    src: fin1Erreur503
  },
  'fin2-scalpers': {
    id: 'fin2-scalpers',
    category: 'ending',
    badge: 'FIN 2/5',
    title: 'Le Paradis des Scalpers',
    subtitle: 'Le Décollage Détourné',
    accent: '#f43f5e',
    src: fin2Scalpers
  },
  'fin3-facture-cloud': {
    id: 'fin3-facture-cloud',
    category: 'ending',
    badge: 'FIN 3/5',
    title: 'Complet, mais à quel prix ?',
    subtitle: 'Le Décollage à Perte',
    accent: '#f97316',
    src: fin3FactureCloud
  },
  'fin4-file-attente': {
    id: 'fin4-file-attente',
    category: 'ending',
    badge: 'FIN 4/5',
    title: 'La Traversée du Désert',
    subtitle: 'Le Décollage dans la Douleur',
    accent: '#f59e0b',
    src: fin4FileAttente
  },
  'fin5-sold-out': {
    id: 'fin5-sold-out',
    category: 'ending',
    badge: 'FIN 5/5',
    title: 'Sold Out en 18 Minutes',
    subtitle: 'L’Orbite Parfaite',
    accent: '#22c55e',
    src: fin5SoldOut
  }
}

const SCENE_ALIASES = {
  intro: 'act1-bureau-j21',
  act1: 'act1-bureau-j21',
  act1_dilemma: 'act1-bureau-j21',
  act1_feedback: 'act1-bureau-j21',
  act2: 'act2-securite-j10',
  act2_dilemma: 'act2-securite-j10',
  act2_feedback: 'act2-securite-j10',
  act3: 'act3-warroom-0945',
  act3_dilemma: 'act3-warroom-0945',
  act3_feedback: 'act3-warroom-0945',
  act4: 'act4-crise-1005',
  act4_dilemma: 'act4-crise-1005',
  act4_resolution: 'act4-crise-1005',
  FIN_1: 'fin1-erreur-503',
  FIN_2: 'fin2-scalpers',
  FIN_3: 'fin3-facture-cloud',
  FIN_4: 'fin4-file-attente',
  FIN_5: 'fin5-sold-out'
}

/**
 * Resolve a character avatar asset with graceful fallback to "neutre".
 */
export function getCharacterAvatar(characterId, mood = 'neutre') {
  const charKey = String(characterId || 'clara').toLowerCase()
  const entry = CHARACTER_AVATARS[charKey] || CHARACTER_AVATARS.clara
  const moodKey = String(mood || 'neutre').toLowerCase()
  const src = entry.moods[moodKey] || entry.moods.neutre
  return {
    ...entry,
    mood: entry.moods[moodKey] ? moodKey : 'neutre',
    src
  }
}

/**
 * Resolve a scene illustration by slug, act shorthand, node ID, or ending ID (FIN_1..FIN_5).
 */
export function getSceneIllustration(sceneKey) {
  const canonical = SCENE_ALIASES[sceneKey] || sceneKey
  return SCENE_ILLUSTRATIONS[canonical] || SCENE_ILLUSTRATIONS['act1-bureau-j21']
}

/**
 * Infer the most expressive avatar mood from a dialogue block's stageDirection and text.
 * Useful when plugging scenario.json directly into the UI.
 */
export function inferCharacterMood(speakerId, stageDirection = '', text = '') {
  const hint = `${stageDirection} ${text}`.toLowerCase()

  if (speakerId === 'clara') {
    if (/(sourire|rayonnante|relâchent|bras|bravo|sold out|complet|nickel|dormir tranquille)/.test(hint)) {
      return 'enthousiaste'
    }
    if (/(blêmit|raidit|fronce|angoisse|glaciale|alerte|coupe|tendue|inquiète|blanche|stop|65 000|68 000|54 000|annuler|cramé)/.test(hint)) {
      return 'tendue'
    }
    return 'neutre'
  }

  if (speakerId === 'mehdi') {
    if (/(alerte|rouge|bond|poing|brutalement|tendu|98 %|95 %|91 %|lâcher|bip|503|sature|cerné|problème)/.test(hint)) {
      return 'alerte'
    }
    if (/(écran|terminal|logs|courbes|commandes|zoome|vérifie|test|clavier|déploie|consol)/.test(hint)) {
      return 'concentre'
    }
    return 'neutre'
  }

  if (speakerId === 'sonia') {
    if (/(paniqu|livide|choquée|blêmit|grimac|nerveuse|rougis|supplie|écarquill|oh non|émeute|boycott|350|pitié|malaise|sourire disparaît|figé)/.test(hint)) {
      return 'panique'
    }
    if (/(sourire|poings|illumine|applaudit|soulagée|euphorique|joie|riant|radieux|kiffer|velours|ador|sold out|record|dingue)/.test(hint)) {
      return 'ravie'
    }
    return 'neutre'
  }

  return 'neutre'
}

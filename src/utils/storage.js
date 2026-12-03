const STORAGE_KEY = 'horizon_sound_unlocked_endings_v1'
const VALID_ENDINGS = new Set(['FIN_1', 'FIN_2', 'FIN_3', 'FIN_4', 'FIN_5'])

export function loadUnlockedEndings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return Array.from(new Set(parsed.filter((id) => VALID_ENDINGS.has(id))))
  } catch {
    return []
  }
}

export function saveUnlockedEndings(endingIds = []) {
  try {
    const clean = Array.from(new Set(endingIds.filter((id) => VALID_ENDINGS.has(id))))
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean))
    return clean
  } catch {
    return endingIds
  }
}

export function clearUnlockedEndings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
  return []
}

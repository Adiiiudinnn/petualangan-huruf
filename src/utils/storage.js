const STORAGE_KEY = "dunia_huruf_progress_v1";

export const DEFAULT_PROGRESS = {
  totalPoints: 0,
  totalStars: 0,
  muted: false,
  learnedLetters: [],
  bestStars: {},
  unlockedBadges: [],
  gamesCompleted: 0
};

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      learnedLetters: Array.isArray(parsed.learnedLetters) ? parsed.learnedLetters : [],
      bestStars: parsed.bestStars && typeof parsed.bestStars === "object" ? parsed.bestStars : {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : []
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function evaluateNewBadges(progress) {
  const unlocked = new Set(progress.unlockedBadges);
  const newlyUnlocked = [];

  const check = (id, condition) => {
    if (condition && !unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  check("explorer", progress.learnedLetters.length >= 10);
  check("master_az", progress.learnedLetters.length >= 26);
  check("vowel_star", (progress.bestStars.vowel || 0) >= 8);
  check("match_pro", (progress.bestStars.match || 0) >= 8);
  check("object_detective", (progress.bestStars.object || 0) >= 8);
  check("sound_hero", (progress.bestStars.listen || 0) >= 8);
  check("word_wizard", (progress.bestStars.spell || 0) >= 6);
  check("star_collector", progress.totalStars >= 50);

  return {
    unlockedBadges: Array.from(unlocked),
    newlyUnlocked
  };
}

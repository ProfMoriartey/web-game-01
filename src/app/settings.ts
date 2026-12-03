/** Game options that aren't audio or controls, saved in the browser. */
export interface GameSettings {
  /** Screen shake on heavy hits, throws and KOs. */
  shake: boolean;
  /** Rounds needed to win an offline match (1, 2 or 3 = best of 1, 3 or 5). */
  roundsToWin: number;
}

const STORAGE_KEY = 'hunter-px-hunter.settings.v1';
const DEFAULTS: GameSettings = { shake: true, roundsToWin: 2 };

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const saved = JSON.parse(raw) as Partial<GameSettings>;
    return {
      shake: typeof saved.shake === 'boolean' ? saved.shake : DEFAULTS.shake,
      roundsToWin: [1, 2, 3].includes(saved.roundsToWin ?? 0)
        ? (saved.roundsToWin as number)
        : DEFAULTS.roundsToWin,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable: settings last for this session.
  }
}

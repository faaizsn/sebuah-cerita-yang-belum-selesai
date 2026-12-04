const PREFIX = 'scyb:';

export interface ReadingPosition {
  sectionId: string;
  progress: number; // 0–100
  updatedAt: number;
}

export interface Settings {
  theme: 'light' | 'dark';
  fontSize: number; // px
  hideChrome: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'light',
  fontSize: 18,
  hideChrome: false,
};

export const FONT_MIN = 15;
export const FONT_MAX = 24;

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(PREFIX + key, value);
  } catch {
    /* penyimpanan tidak tersedia (mode privat, dll.) — abaikan */
  }
}

export function loadPosition(): ReadingPosition | null {
  const raw = safeGet('position');
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ReadingPosition;
    if (typeof parsed.sectionId !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function savePosition(pos: ReadingPosition): void {
  safeSet('position', JSON.stringify(pos));
}

export function loadSettings(): Settings {
  const raw = safeGet('settings');
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontSize: clampFont(Number(parsed.fontSize ?? DEFAULT_SETTINGS.fontSize)),
      hideChrome: Boolean(parsed.hideChrome),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  safeSet('settings', JSON.stringify(settings));
}

export function clampFont(size: number): number {
  if (Number.isNaN(size)) return DEFAULT_SETTINGS.fontSize;
  return Math.min(FONT_MAX, Math.max(FONT_MIN, size));
}

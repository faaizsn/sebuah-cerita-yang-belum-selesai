import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_SETTINGS,
  clampFont,
  loadSettings,
  saveSettings,
  type Settings,
} from '../lib/storage';

interface SettingsContextValue extends Settings {
  setTheme: (theme: Settings['theme']) => void;
  toggleTheme: () => void;
  increaseFont: () => void;
  decreaseFont: () => void;
  toggleChrome: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    return loadSettings();
  });

  useEffect(() => {
    saveSettings(settings);
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.style.setProperty('--reading-size', `${settings.fontSize}px`);
  }, [settings]);

  const setTheme = useCallback(
    (theme: Settings['theme']) => setSettings((s) => ({ ...s, theme })),
    [],
  );
  const toggleTheme = useCallback(
    () => setSettings((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })),
    [],
  );
  const increaseFont = useCallback(
    () => setSettings((s) => ({ ...s, fontSize: clampFont(s.fontSize + 1) })),
    [],
  );
  const decreaseFont = useCallback(
    () => setSettings((s) => ({ ...s, fontSize: clampFont(s.fontSize - 1) })),
    [],
  );
  const toggleChrome = useCallback(
    () => setSettings((s) => ({ ...s, hideChrome: !s.hideChrome })),
    [],
  );

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      setTheme,
      toggleTheme,
      increaseFont,
      decreaseFont,
      toggleChrome,
    }),
    [settings, setTheme, toggleTheme, increaseFont, decreaseFont, toggleChrome],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings harus dipakai di dalam SettingsProvider');
  return ctx;
}

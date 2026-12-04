import { List, Minus, Moon, Plus, Sun, EyeOff, BookOpen } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { FONT_MAX, FONT_MIN } from '../lib/storage';

interface Props {
  onOpenToc: () => void;
}

/** Toolbar baca: font control, tema, daftar isi, dan reading mode */
export function ReaderToolbar({ onOpenToc }: Props) {
  const { theme, toggleTheme, fontSize, increaseFont, decreaseFont, toggleChrome, hideChrome } =
    useSettings();

  const btn =
    'focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-2)] transition hover:bg-[var(--bg-2)] hover:text-[var(--text)] disabled:opacity-40';

  return (
    <div
      className={`fixed left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)]/95 px-2 py-1.5 font-ui shadow-sm backdrop-blur ${
        hideChrome ? 'bottom-4' : 'bottom-20 sm:bottom-16'
      }`}
    >
      <button type="button" onClick={onOpenToc} className={btn} aria-label="Buka daftar isi" title="Daftar isi">
        <List size={18} />
      </button>
      <span className="mx-1 h-5 w-px bg-[var(--line)]" />
      <button
        type="button"
        onClick={decreaseFont}
        disabled={fontSize <= FONT_MIN}
        className={btn}
        aria-label="Perkecil teks"
        title="Perkecil teks"
      >
        <Minus size={16} />
      </button>
      <span className="min-w-[2.5rem] text-center text-xs tabular-nums text-[var(--text-2)]" aria-live="polite">
        {fontSize}px
      </span>
      <button
        type="button"
        onClick={increaseFont}
        disabled={fontSize >= FONT_MAX}
        className={btn}
        aria-label="Perbesar teks"
        title="Perbesar teks"
      >
        <Plus size={16} />
      </button>
      <span className="mx-1 h-5 w-px bg-[var(--line)]" />
      <button
        type="button"
        onClick={toggleTheme}
        className={btn}
        aria-label={theme === 'dark' ? 'Gunakan mode Warm Ivory' : 'Gunakan mode malam'}
        title={theme === 'dark' ? 'Warm Ivory' : 'Mode malam'}
      >
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      <span className="mx-1 h-5 w-px bg-[var(--line)]" />
      <button
        type="button"
        onClick={toggleChrome}
        className={btn}
        aria-label={hideChrome ? 'Tampilkan navigasi' : 'Mode baca tanpa gangguan'}
        title={hideChrome ? 'Tampilkan navigasi' : 'Mode baca'}
      >
        {hideChrome ? <BookOpen size={17} /> : <EyeOff size={17} />}
      </button>
    </div>
  );
}

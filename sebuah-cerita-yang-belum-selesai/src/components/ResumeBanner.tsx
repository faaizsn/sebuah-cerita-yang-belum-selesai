import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/chapter';
import { loadPosition, type ReadingPosition } from '../lib/storage';

/** Tampilkan opsi "Lanjutkan Membaca" bila ada posisi tersimpan */
export function ResumeBanner() {
  const [pos, setPos] = useState<ReadingPosition | null>(null);

  useEffect(() => {
    const saved = loadPosition();
    if (saved && saved.progress > 0 && saved.progress < 98) setPos(saved);
  }, []);

  if (!pos) return null;
  const section = SECTIONS.find((s) => s.id === pos.sectionId);
  if (!section) return null;

  return (
    <div className="mb-10 rounded-sm border border-[var(--line)] bg-[var(--bg-2)] px-5 py-4 text-left font-ui">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-2)]">Terakhir dibaca</p>
      <p className="mt-1 font-chapter text-lg text-[var(--text)]">
        {section.label} — {section.title}
      </p>
      <Link
        to={`/baca#${section.id}`}
        className="focus-ring mt-3 inline-block text-sm text-[var(--accent)] underline-offset-4 hover:underline"
      >
        Lanjutkan Membaca →
      </Link>
    </div>
  );
}

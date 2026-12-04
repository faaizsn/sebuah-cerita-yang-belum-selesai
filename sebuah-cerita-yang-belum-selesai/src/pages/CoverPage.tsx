import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BOOK_TITLE, CHAPTER_LABEL, CHAPTER_SUBTITLE, CHAPTER_TITLE, STORY_DATE } from '../data/chapter';
import { TableOfContents } from '../components/TableOfContents';
import { ResumeBanner } from '../components/ResumeBanner';

/** Ilustrasi minimalis: dua kursi kosong menghadap senja */
function TwoChairsIllustration() {
  return (
    <svg viewBox="0 0 400 260" className="h-auto w-full max-w-md" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEE6D8" />
          <stop offset="0.6" stopColor="#E8D6C0" />
          <stop offset="1" stopColor="#D9C2A8" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#sky)" rx="2" />
      <circle cx="200" cy="150" r="46" fill="#D9CCBA" opacity="0.85" />
      <line x1="40" y1="190" x2="360" y2="190" stroke="#88776B" strokeWidth="1" opacity="0.5" />
      <g stroke="#382B25" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.75">
        <path d="M118 120 v70 M118 150 h34 M152 150 v40 M118 190 v10 M152 190 v10" />
        <path d="M108 120 h18 v-2" />
        <path d="M248 120 v70 M248 150 h34 M282 150 v40 M248 190 v10 M282 190 v10" />
        <path d="M238 120 h18 v-2" />
      </g>
      <line x1="118" y1="105" x2="118" y2="120" stroke="#382B25" strokeWidth="2" opacity="0.75" />
      <line x1="282" y1="105" x2="282" y2="120" stroke="#382B25" strokeWidth="2" opacity="0.75" />
    </svg>
  );
}

export default function CoverPage() {
  const [tocOpen, setTocOpen] = useState(false);

  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-xl">
        <ResumeBanner />

        <p className="font-ui text-[11px] uppercase tracking-[0.4em] text-[var(--text-2)]">
          A Personal Digital Novel
        </p>

        <h1 className="mt-6 font-display text-4xl leading-tight tracking-[0.04em] text-[var(--text)] sm:text-5xl">
          {BOOK_TITLE}
        </h1>

        <div className="my-8 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-12 bg-[var(--line)]" />
          <span className="font-chapter text-lg italic text-[var(--accent)]">{CHAPTER_LABEL}</span>
          <span className="h-px w-12 bg-[var(--line)]" />
        </div>

        <p className="font-chapter text-2xl leading-snug text-[var(--text)] sm:text-3xl">{CHAPTER_TITLE}</p>

        <p className="mx-auto mt-5 max-w-md font-body text-[15px] italic leading-relaxed text-[var(--text-2)]">
          {CHAPTER_SUBTITLE}
        </p>

        <div className="my-10 flex justify-center">
          <TwoChairsIllustration />
        </div>

        <p className="font-ui text-xs tracking-[0.2em] text-[var(--text-2)]">{STORY_DATE}</p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/baca"
            className="focus-ring inline-flex min-w-[200px] items-center justify-center rounded-full bg-[var(--accent)] px-8 py-3.5 font-ui text-sm font-medium tracking-wide text-[var(--bg)] shadow-sm transition hover:opacity-90"
          >
            Mulai Membaca
          </Link>
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="focus-ring inline-flex min-w-[200px] items-center justify-center rounded-full border border-[var(--line)] px-8 py-3.5 font-ui text-sm tracking-wide text-[var(--text)] transition hover:bg-[var(--bg-2)]"
          >
            Daftar Isi
          </button>
        </div>
      </div>

      <TableOfContents open={tocOpen} onClose={() => setTocOpen(false)} />
    </main>
  );
}

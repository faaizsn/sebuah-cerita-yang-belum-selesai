import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { SECTIONS } from '../data/chapter';
import { ReadingProgress } from '../components/ReadingProgress';
import { ReaderToolbar } from '../components/ReaderToolbar';
import { TableOfContents } from '../components/TableOfContents';
import { Ornament } from '../components/Ornament';
import { useSettings } from '../context/SettingsContext';
import { savePosition } from '../lib/storage';

/** Halaman baca utama: seluruh bab ditampilkan berurutan dalam satu halaman */
export default function ReadPage() {
  const [tocOpen, setTocOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const { hideChrome } = useSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const closeToc = () => setTocOpen(false);

  // Scroll ke bab sesuai hash (#bab-20 dsb.)
  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) return;
    const el = sectionRefs.current[id];
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }, [location.hash]);

  // Deteksi bab aktif & simpan posisi terakhir ke localStorage
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.35;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = sectionRefs.current[s.id];
        if (el && el.getBoundingClientRect().top <= marker) current = s.id;
      }
      setActiveId(current);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      savePosition({ sectionId: current, progress, updatedAt: Date.now() });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const index = useMemo(() => SECTIONS.findIndex((s) => s.id === activeId), [activeId]);
  const prev = index > 0 ? SECTIONS[index - 1] : null;
  const next = index < SECTIONS.length - 1 ? SECTIONS[index + 1] : null;

  const goTo = (id: string) => {
    navigate({ pathname: '/baca', hash: `#${id}` });
  };

  const navBtn =
    'focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 font-ui text-sm text-[var(--text)] transition hover:bg-[var(--bg-2)]';

  return (
    <div className="min-h-[100dvh]">
      <ReadingProgress />

      {!hideChrome && (
        <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur transition-opacity">
          <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 px-5 py-3 font-ui">
            <Link to="/" className="focus-ring flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--text-2)] hover:text-[var(--text)]">
              <Home size={14} /> Sampul
            </Link>
            <p className="truncate text-center font-chapter text-sm italic text-[var(--text-2)]">
              Sebuah Cerita yang Belum Selesai
            </p>
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="focus-ring text-xs uppercase tracking-[0.2em] text-[var(--text-2)] hover:text-[var(--text)]"
            >
              Daftar Isi
            </button>
          </div>
        </header>
      )}

      <article className="mx-auto max-w-[760px] px-6 pb-40 pt-12 sm:px-10 sm:pt-16">
        <p className="mb-2 text-center font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--text-2)]">
          Chapter IV
        </p>
        <h1 className="mb-16 text-center font-display text-lg tracking-[0.12em] text-[var(--text-2)]">
          Sebuah Cerita yang Belum Selesai
        </h1>

        {SECTIONS.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => {
              sectionRefs.current[section.id] = el;
            }}
            className="scroll-mt-24"
          >
            {i > 0 && <Ornament />}

            <header className="mb-12 text-center">
              <p className="chapter-ornament font-ui text-[11px] uppercase">{section.label}</p>
              <h2 className="mt-4 font-chapter text-4xl leading-tight text-[var(--text)] sm:text-5xl">
                {section.title}
              </h2>
            </header>

            <div className="prose-reading">
              {section.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-24 flex justify-center">
          <Link to="/penutup" className="focus-ring font-ui text-sm text-[var(--accent)] underline-offset-4 hover:underline">
            Lanjut ke Halaman Penutup →
          </Link>
        </div>
      </article>

      {!hideChrome && (
        <nav
          aria-label="Navigasi bab"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur"
        >
          <div className="mx-auto flex max-w-[760px] items-center justify-between gap-2 font-ui">
            {prev ? (
              <button type="button" onClick={() => goTo(prev.id)} className={navBtn}>
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">Bab Sebelumnya</span>
                <span className="sm:hidden">Sebelumnya</span>
              </button>
            ) : (
              <span />
            )}
            <button type="button" onClick={() => setTocOpen(true)} className="focus-ring text-xs uppercase tracking-[0.2em] text-[var(--text-2)]">
              {SECTIONS[index]?.label}
            </button>
            {next ? (
              <button type="button" onClick={() => goTo(next.id)} className={navBtn}>
                <span className="hidden sm:inline">Bab Berikutnya</span>
                <span className="sm:hidden">Berikutnya</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <Link to="/penutup" className={navBtn}>
                Penutup
                <ChevronRight size={16} />
              </Link>
            )}
          </div>
        </nav>
      )}

      <TableOfContents open={tocOpen} onClose={closeToc} currentId={activeId} />
      <ReaderToolbar onOpenToc={() => setTocOpen(true)} />
    </div>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { SECTIONS } from '../data/chapter';

interface Props {
  open: boolean;
  onClose: () => void;
  currentId?: string;
}

/** Daftar isi sebagai panel overlay. Setiap judul menuju bab terkait. */
export function TableOfContents({ open, onClose, currentId }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex" role="dialog" aria-modal="true" aria-label="Daftar isi">
      <button
        type="button"
        className="absolute inset-0 bg-[#382B25]/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Tutup daftar isi"
      />
      <aside className="relative ml-auto flex h-full w-full max-w-md flex-col bg-[var(--bg)] shadow-xl animate-[slideIn_0.35s_ease-out]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
          <div>
            <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--text-2)]">Chapter IV</p>
            <h2 className="font-display text-xl text-[var(--text)]">Daftar Isi</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full p-2 text-[var(--text-2)] hover:bg-[var(--bg-2)]"
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="no-scrollbar flex-1 overflow-y-auto px-6 py-6">
          <ol className="space-y-1">
            {SECTIONS.map((s) => {
              const isCurrent = s.id === currentId;
              return (
                <li key={s.id}>
                  <Link
                    to={`/baca#${s.id}`}
                    onClick={onClose}
                    className={`focus-ring group block rounded-md px-3 py-3 transition hover:bg-[var(--bg-2)] ${
                      isCurrent ? 'bg-[var(--bg-2)]' : ''
                    }`}
                  >
                    <span className="block font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                      {s.label}
                    </span>
                    <span className="mt-0.5 block font-chapter text-lg leading-snug text-[var(--text)] group-hover:text-[var(--accent)]">
                      {s.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>
      <style>{`@keyframes slideIn { from { transform: translateX(24px); opacity: 0 } to { transform: none; opacity: 1 } }`}</style>
    </div>
  );
}

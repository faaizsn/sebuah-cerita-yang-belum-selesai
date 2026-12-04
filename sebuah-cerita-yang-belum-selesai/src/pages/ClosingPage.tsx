import { Link } from 'react-router-dom';
import { CLOSING_QUOTE, CLOSING_SIGNATURE } from '../data/chapter';

/** Halaman penutup setelah epilog. Tidak ada tombol menuju Chapter V. */
export default function ClosingPage() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-24 text-center">
      <div className="w-full max-w-2xl">
        <div className="mx-auto mb-16 h-px w-24 bg-[var(--line)]" aria-hidden="true" />

        <blockquote className="font-display text-2xl leading-[1.6] text-[var(--text)] sm:text-[1.9rem]">
          <p>&ldquo;{CLOSING_QUOTE}&rdquo;</p>
        </blockquote>

        <div className="my-20 flex flex-col items-center gap-6" aria-hidden="true">
          <span className="h-px w-40 bg-[var(--line)]" />
        </div>

        <p className="font-chapter text-5xl tracking-[0.3em] text-[var(--text)] sm:text-6xl">SELESAI.</p>
        <p className="mt-6 font-chapter text-xl italic text-[var(--text-2)]">Dua bulan yang akan tetap menjadi cerita.</p>

        <div className="mx-auto mt-24 h-px w-24 bg-[var(--line)]" aria-hidden="true" />

        <p className="mx-auto mt-10 max-w-md font-body text-sm italic leading-relaxed text-[var(--text-2)]">
          — {CLOSING_SIGNATURE}
        </p>

        <div className="mt-20">
          <Link to="/" className="focus-ring font-ui text-xs uppercase tracking-[0.25em] text-[var(--text-2)] hover:text-[var(--text)]">
            Kembali ke Sampul
          </Link>
        </div>
      </div>
    </main>
  );
}

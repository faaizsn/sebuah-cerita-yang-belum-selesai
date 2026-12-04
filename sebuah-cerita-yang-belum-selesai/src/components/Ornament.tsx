/** Pemisah dekoratif minimalis antar bab */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-12 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-[var(--line)]" />
      <svg width="14" height="14" viewBox="0 0 14 14" className="text-[var(--accent)]">
        <path d="M7 0 L8.2 5.8 L14 7 L8.2 8.2 L7 14 L5.8 8.2 L0 7 L5.8 5.8 Z" fill="currentColor" opacity="0.75" />
      </svg>
      <span className="h-px w-16 bg-[var(--line)]" />
    </div>
  );
}

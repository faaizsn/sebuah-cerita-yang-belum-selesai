# Sebuah Cerita yang Belum Selesai — Chapter IV

Website digital novel (React + TypeScript + Tailwind CSS + Vite). Semua berjalan lokal, tanpa backend, database, login, atau API berbayar.

## Menjalankan
```bash
npm install
npm run dev      # development
npm run build    # production build ke folder dist/
npm run preview  # cek hasil build
```

## Deploy ke Vercel
1. Push folder ini ke GitHub, lalu import di vercel.com.
2. Framework preset: Vite. Build command: `npm run build`. Output: `dist`.
3. `vercel.json` sudah menyiapkan rewrite SPA, sehingga rute `/baca` dan `/penutup` bisa dibuka langsung.

## Struktur
- `src/data/chapter.ts` — seluruh naskah Chapter IV (sumber konten utama).
- `src/pages/` — CoverPage, ReadPage, ClosingPage.
- `src/components/` — toolbar baca, daftar isi, progress bar, banner Lanjutkan Membaca, ornamen.
- `src/context/SettingsContext.tsx` — tema dan ukuran font, disimpan di localStorage.
- `src/lib/storage.ts` — helper localStorage (posisi baca dan pengaturan).
- `src/index.css` — variabel warna dan gaya prose.

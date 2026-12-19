import { defineConfig } from 'vite';

/**
 * GitHub Pages بيخدم المشروع من مسار /<repo>/ مش من الجذر.
 * الإصدار بيتبني على /solar-system-3d/ عشان مسارات الخامات والصوت تشتغل.
 * لو غيّرت اسم الريبو أو استخدمت دومين مخصص: BASE_PATH=/ npm run build
 */
export default defineConfig(({ command }) => ({
  base: process.env.BASE_PATH ?? (command === 'build' ? '/solar-system-3d/' : '/'),
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
  },
}));

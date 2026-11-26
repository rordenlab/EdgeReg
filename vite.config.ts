import { defineConfig } from 'vite'

const isolate = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' }

// Served at the custom domain root https://www.edgereg.org/ (public/CNAME drives the
// GitHub Pages custom domain). Assets resolve at '/', not a repo subpath. Reference
// bundled assets via import.meta.env.BASE_URL so a base change stays in one place.
export default defineConfig({
  base: '/',
  // Cross-origin isolation lets niimath load its multithreaded WASM. The deployed site gets
  // the same headers from public/coi-sw.js.
  server: {
    open: '/index.html',
    port: 8091,
    headers: isolate,
  },
  preview: { headers: isolate },
  worker: {
    format: 'es',
  },
  build: {
    target: 'esnext',
  },
  // Vite's dev dep-prebundler (esbuild) trips on the `new Worker(new URL(...))`
  // WASM worker in these packages — it can't resolve the worker module under
  // .vite/deps. Exclude them so the worker stays a standalone module whose runtime
  // URL resolves. (Production `vite build` uses Rollup and handles it either way;
  // this is dev-mode only.) niimath is vendored as local source (src/niimath/), not a
  // dep, so it isn't prebundled and needs no exclusion — only @niivue/dcm2niix does.
  optimizeDeps: {
    // Both packages construct a WASM Web Worker via `new Worker(new URL('./worker.js',
    // import.meta.url))`; Vite's esbuild dep-prebundler can't resolve that under .vite/deps,
    // so exclude them and let the worker + .wasm stay hashed assets (dev + build).
    exclude: ['@niivue/dcm2niix', '@niivue/niimath'],
  },
})

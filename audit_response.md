# Audit response — EdgeReg 1.1.0 (2026-12-26)

Scope: upgrade to NiiVue 1.0.0-rc.354, dcm2niix 1.4.20261225-rc.0, niimath 1.4.20261215; vendored dcm2niix wrapper removed. Sources: external review plus security, refactor and docs agents.

## Fix

| Item | Decision |
|---|---|
| Failed load showed the old scan under the new filename (external, High) | rc.354 prepares the new volume before removing the old one. `loadSlot()` now blanks the panel. Smoke step 5b covers it. |
| Stalled dcm2niix WASM download blocked the queue (external, Medium) | The package has no default timeout. Pass `timeoutMs` of 10 min, because it covers conversion as well as init. |
| License text and missing notices (external, Low) | niimath is BSD-2-Clause AND Apache-2.0 (N4). Docs corrected; the build writes `dist/THIRD_PARTY_LICENSES.txt`. |
| Notice step needed Unix `tail` and globs (re-audit, Low) | Replaced with `scripts/licenses.mjs`, so `npm run build` no longer depends on the shell. |
| False statements in `AGENTS.md` and comments | Corrected: niimath overlap and dispose behavior, WebGPU fallback. |
| Redundant cast and duplicate Vite comment | Removed. |

## Discuss

- **WebGL2 fallback.** If `navigator.gpu` exists but no adapter does, NiiVue now runs on WebGL2 (rc.9 threw). Registration works, so this is accepted. Dropping the WebGPU requirement altogether is a product decision for the owner.

## Ignore / defer

- **View leak when HMR lands mid-attach:** development only; tracking attached viewers adds state for no user benefit.
- **`headerText()` fallback, `LocInfo`, shared smoke wait helper:** churn on untouched code.
- **mindgrab / `@brainchop/core`:** not a dependency; brain extraction is out of scope here.
- **NiiVue keyboard shortcuts now default to off:** never documented in EdgeReg.

## Not verified

Safari and Firefox, real-GPU rendering, the live GitHub Pages service worker, registration accuracy.

## Next steps

- Nothing is committed or pushed; owner sign-off is required. A push to `main` deploys to www.edgereg.org.
- `npm run test:e2e` needs port 4173 free.

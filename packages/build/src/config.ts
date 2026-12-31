import { join } from 'node:path'
import { root } from './root.ts'

// Same Linux/Chromium harness: baseline 552,408 bytes; localized menu labels 564,204 (+11,796, 2.14%).
// Retain 796 bytes of headroom with the memory gate enabled.
// Patch-based title bar updates (virtual dom diffTree in the worker bundle): origin/main 563,592 bytes measured
// locally; patch-based candidate 569,956 (+6,364, 1.13%). Headroom 1,044 bytes; the gate stays enabled.
export const threshold = 571_000

export const instantiations = 6000

export const instantiationsPath = join(root, 'packages', 'title-bar-worker')

export const workerPath = join(root, '.tmp/dist/dist/titleBarWorkerMain.js')

export const playwrightPath = import.meta.resolve('../../../node_modules/playwright/index.mjs').toString()

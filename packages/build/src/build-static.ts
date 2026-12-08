import { cp, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { root } from './root.ts'

const require = createRequire(join(root, 'packages', 'server', 'package.json'))

const sharedProcessUrl = pathToFileURL(require.resolve('@lvce-editor/shared-process')).toString()

const sharedProcess = await import(sharedProcessUrl)

process.env.PATH_PREFIX = '/explorer-view'
const { commitHash } = await sharedProcess.exportStatic({
  root,
  extensionPath: '',
  extensionPaths: ['.tmp/chat-view-2'],
  testPath: 'packages/e2e',
})

// The runtime HTML points at the production worker path. Replace the shipped
// worker there so the static suite exercises this checkout too.
const workerPath = join(root, '.tmp/dist/dist/titleBarWorkerMain.js')
const titleBarWorkerPath = join(root, 'dist', commitHash, 'packages', 'title-bar-worker', 'dist', 'titleBarWorkerMain.js')
await mkdir(dirname(titleBarWorkerPath), { recursive: true })
await cp(workerPath, titleBarWorkerPath)

// The e2e server links the test worker with --link; the static suite needs the same version.
// test-worker only exports its package entry, so resolve that entry's import condition instead of a deep dist path.
const testWorkerSourcePath = fileURLToPath(import.meta.resolve('@lvce-editor/test-worker'))
const testWorkerPath = join(root, 'dist', commitHash, 'packages', 'test-worker', 'dist', 'testWorkerMain.js')
await mkdir(dirname(testWorkerPath), { recursive: true })
await cp(testWorkerSourcePath, testWorkerPath)

await cp(join(root, 'dist'), join(root, '.tmp', 'static'), { recursive: true })

import { cp, mkdir, readFile, realpath } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

interface IntegrationConfig {
  readonly artifacts: readonly (readonly [string, string])[]
  readonly scripts: readonly string[]
}

if (!process.argv[2]) throw new Error('Pass the path to a disposable LVCE checkout')
const here = dirname(fileURLToPath(import.meta.url))
const owner = resolve(here, '../..')
const application = resolve(process.argv[2])
const manifest = JSON.parse(await readFile(join(application, 'package.json'), 'utf8')) as { name?: string }
if (manifest.name !== 'lvce-editor') throw new Error('Expected an LVCE application checkout')
const config = JSON.parse(await readFile(join(here, 'config.json'), 'utf8')) as IntegrationConfig
const tests = join(application, 'packages/extension-host-worker-tests')
await mkdir(join(tests, 'scripts'), { recursive: true })
for (const path of config.scripts) {
  await cp(join(here, 'scripts', path.split('/').at(-1) ?? ''), join(application, path))
}
// Exercise this repository's build in the pinned application runtime.
for (const [from, to] of config.artifacts) {
  let target = join(application, to)
  try {
    target = await realpath(target)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
  await cp(join(owner, from), target, { recursive: true })
}

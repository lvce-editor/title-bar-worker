import type { ElectronApplication, Page } from '@playwright/test'
import { _electron as electron, expect } from '@playwright/test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const require = createRequire(join(root, 'packages/main-process/package.json'))
const profile = await mkdtemp(join(tmpdir(), 'lvce-titlebarless-test-'))
const env = {
  ...process.env,
  LVCE_ROOT: root,
  LVCE_SHARED_PROCESS_PATH: join(root, 'packages/shared-process/src/sharedProcessMain.ts'),
  XDG_CACHE_HOME: join(profile, 'cache'),
  XDG_CONFIG_HOME: join(profile, 'config'),
  XDG_DATA_HOME: join(profile, 'data'),
  XDG_STATE_HOME: join(profile, 'state'),
}
let app: ElectronApplication | undefined
const launch = async (): Promise<{ app: ElectronApplication; page: Page }> => {
  const application = await electron.launch({
    args: ['--no-sandbox', join(root, 'packages/main-process'), `--user-data-dir=${join(profile, 'chromium')}`],
    env,
    executablePath: require('electron'),
  })
  const { stderr } = application.process()
  assert.ok(stderr)
  stderr.on('data', (data) => process.stderr.write(data))
  application.on('console', (message) => console.log(message.text()))
  const paths = await application.evaluate(({ app }) => ({ config: process.env.XDG_CONFIG_HOME, data: app.getPath('userData') }))
  assert.equal(paths.config, env.XDG_CONFIG_HOME)
  assert.ok(paths.data.startsWith(profile + '/'), `Unexpected user data path: ${paths.data}`)
  const page = await application.firstWindow()
  page.on('pageerror', (error) => console.error(error))
  page.on('console', (message) => console.log(message.text()))
  page.on('response', (response) => {
    if (response.status() >= 400) console.error(response.status(), response.url())
  })
  console.log('Window URL', page.url())
  const startupStarted = performance.now()
  try {
    await expect(page.locator('.Main')).toBeVisible({ timeout: 30_000 })
    await expect(page.locator('.ActivityBarItem').first()).toBeVisible({ timeout: 30_000 })
    console.log(`Workbench ready after ${Math.round(performance.now() - startupStarted)}ms`)
  } catch (error) {
    console.error('Workbench startup failed', page.url(), await page.locator('body').innerText())
    throw error
  }
  return { app: application, page }
}
const command = (page: Page, name: string, ...args: unknown[]): Promise<void> =>
  page.evaluate(
    async ({ args, name }) => {
      const script = document.querySelector('script[src*="rendererProcessMain"]') as HTMLScriptElement
      const { executeCommand } = await import(script.src)
      await executeCommand(name, ...args)
    },
    { args, name },
  )
const top = async (page: Page, selector: string): Promise<number | undefined> => {
  const box = await page.locator(selector).boundingBox()
  return box?.y
}
const compactTitleBarPattern = /CompactTitleBar/
interface LayoutSnapshot {
  readonly bar: Box | null
  readonly main: Box | null
  readonly sidebar: Box | null
  readonly viewport: { readonly height: number; readonly width: number }
}
type Box = { readonly height: number; readonly width: number; readonly x: number; readonly y: number }
const readLayout = async (page: Page): Promise<LayoutSnapshot> => {
  const bar = await page.locator('.TitleBar').boundingBox()
  const sidebar = await page.locator('.SideBar:not(.SecondarySideBar)').boundingBox()
  const main = await page.locator('.Main').boundingBox()
  const viewport = await page.evaluate(() => ({ height: window.innerHeight, width: window.innerWidth }))
  return { bar, main, sidebar, viewport }
}
// Window resizes (fullscreen exit, setBounds, reload) settle asynchronously; wait for two equal consecutive reads.
const waitForStableLayout = async (page: Page): Promise<void> => {
  const deadline = Date.now() + 15_000
  let previous = JSON.stringify(await readLayout(page))
  while (Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    const current = JSON.stringify(await readLayout(page))
    if (current === previous) return
    previous = current
  }
}
const checkCompact = async (page: Page): Promise<void> => {
  await expect(page.locator('.Workbench')).toHaveClass(compactTitleBarPattern)
  await expect.poll(() => top(page, '.Main')).toBe(0)
  await expect.poll(() => top(page, '.SideBar:not(.SecondarySideBar)')).toBe(29)
  await expect.poll(() => top(page, '.ActivityBar')).toBe(29)
  await waitForStableLayout(page)
  // Reload can replace placeholder viewlets after the workbench class is applied.
  await expect(async () => {
    const layout = await readLayout(page)
    const { bar, main, sidebar } = layout
    const details = `layout: ${JSON.stringify(layout)}`
    assert.ok(bar && sidebar && main, details)
    assert.ok(bar.x + bar.width <= main.x || bar.x >= main.x + main.width, details)
    assert.ok(bar.x <= sidebar.x && bar.x + bar.width >= sidebar.x + sidebar.width, details)
  }).toPass({ timeout: 15_000 })
  for (const label of ['Minimize', 'Maximize', 'Close']) {
    const button = page.getByRole('button', { exact: true, name: label })
    await expect(button).toBeVisible()
    await expect(button).toHaveCSS('app-region', 'no-drag')
    await expect(async () => {
      const bounds = await button.boundingBox()
      const sidebar = await page.locator('.SideBar:not(.SecondarySideBar)').boundingBox()
      assert.ok(bounds && sidebar)
      assert.ok(bounds.y + bounds.height <= sidebar.y)
    }).toPass({ timeout: 15_000 })
  }
  await expect(page.locator('.TitleBar')).toHaveCSS('app-region', 'drag')
}
try {
  let page: Page
  ;({ app, page } = await launch())
  await expect(page.locator('.Workbench')).not.toHaveClass(/TitleBarless/)
  await expect.poll(() => top(page, '.Main')).toBe(29)
  await app.close()
  app = undefined
  const settings = join(env.XDG_CONFIG_HOME, 'lvce-oss/settings.json')
  await mkdir(join(env.XDG_CONFIG_HOME, 'lvce-oss'), { recursive: true })
  // The requested mode must also work when native style / WCO were previously selected.
  await writeFile(
    settings,
    JSON.stringify({ 'window.controlsOverlay.enabled': true, 'window.titleBarless.enabled': true, 'window.titleBarStyle': 'native' }),
  )
  ;({ app, page } = await launch())
  await checkCompact(page)
  await command(page, 'Layout.showSecondarySideBar')
  await expect(page.locator('.SecondarySideBar')).toBeVisible()
  assert.equal(await top(page, '.SecondarySideBar'), 0)
  await command(page, 'Layout.toggleSideBarPosition')
  await checkCompact(page)
  assert.equal(await top(page, '.SecondarySideBar'), 0)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(1000, 700))
  await checkCompact(page)
  await command(page, 'Layout.toggleSideBar')
  await expect(page.locator('.Workbench')).not.toHaveClass(compactTitleBarPattern)
  await expect.poll(() => top(page, '.Main')).toBe(29)
  await expect(page.getByRole('button', { exact: true, name: 'Close' })).toBeVisible()
  await command(page, 'Layout.toggleSideBar')
  await checkCompact(page)
  await command(page, 'Layout.enterSideBarFocusMode')
  await expect(page.locator('.Main')).toBeHidden()
  await expect(page.getByRole('button', { exact: true, name: 'Close' })).toBeVisible()
  await command(page, 'Layout.leaveSideBarFocusMode')
  await checkCompact(page)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setFullScreen(true))
  await expect(page.locator('.TitleBar')).toBeHidden()
  await expect.poll(() => top(page, '.ActivityBar')).toBe(0)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setFullScreen(false))
  await checkCompact(page)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setBounds({ height: 700, width: 1000, x: 100, y: 100 }))
  await checkCompact(page)
  const windowBounds = await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getBounds())
  const dragArea = await page.locator('.TitleBar').boundingBox()
  assert.ok(dragArea)
  execFileSync('xdotool', [
    'mousemove',
    '--sync',
    String(windowBounds.x + dragArea.x + 10),
    String(windowBounds.y + 12),
    'sleep',
    '0.2',
    'mousedown',
    '1',
    'sleep',
    '0.1',
    'mousemove_relative',
    '--',
    '10',
    '10',
    'sleep',
    '0.2',
    'mousemove_relative',
    '--',
    '40',
    '30',
    'sleep',
    '0.1',
    'mouseup',
    '1',
  ])
  await expect.poll(() => app?.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getBounds().x)).not.toBe(windowBounds.x)
  await page.getByRole('button', { exact: true, name: 'Maximize' }).click()
  await expect.poll(() => app?.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].isMaximized())).toBe(true)
  await page.getByRole('button', { exact: true, name: 'Maximize' }).click()
  await expect.poll(() => app?.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].isMaximized())).toBe(false)
  await page.getByRole('button', { exact: true, name: 'Minimize' }).click()
  await expect.poll(() => app?.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].isMinimized())).toBe(true)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].restore())
  await page.reload()
  await checkCompact(page)
  await app.close()
  app = undefined
  ;({ app, page } = await launch())
  await checkCompact(page)
  const enabledClosed = app.waitForEvent('close')
  await page.getByRole('button', { exact: true, name: 'Close' }).click()
  await enabledClosed
  app = undefined
  await writeFile(
    settings,
    JSON.stringify({ 'window.controlsOverlay.enabled': false, 'window.titleBarless.enabled': false, 'window.titleBarStyle': 'custom' }),
  )
  ;({ app, page } = await launch())
  await expect(page.locator('.Workbench')).not.toHaveClass(/TitleBarless/)
  await expect.poll(() => top(page, '.Main')).toBe(29)
  const closed = app.waitForEvent('close')
  await page.getByRole('button', { exact: true, name: 'Close' }).click()
  await closed
  app = undefined
  console.log(
    'Linux titlebarless layout: geometry, both sidebar positions, hidden sidebar, resize, fullscreen, controls, reload, persistence and disabling passed',
  )
} finally {
  await app?.close()
  await rm(profile, { force: true, recursive: true })
}

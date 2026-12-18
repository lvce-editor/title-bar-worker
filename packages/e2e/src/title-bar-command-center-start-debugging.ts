import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-start-debugging'

export const test: Test = async ({ expect, Locator, QuickPick, TitleBarMenuBar }) => {
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  await QuickPick.selectItem('Start Debugging')

  const runAndDebug = Locator('.RunAndDebug')
  await expect(runAndDebug).toBeVisible()
}

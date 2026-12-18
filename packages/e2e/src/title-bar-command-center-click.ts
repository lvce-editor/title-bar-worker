import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-click'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  await Command.execute('QuickPick.close')
  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeHidden()
}

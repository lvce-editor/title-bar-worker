import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-show-run-commands'

export const test: Test = async ({ Command, expect, Locator, QuickPick, TitleBarMenuBar }) => {
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  await QuickPick.selectItem('Show and Run Commands')

  await QuickPick.setValue('>Help: About')
  const quickPickItem = Locator('.QuickPickItem', { hasText: 'Help: About' })
  await expect(quickPickItem).toBeVisible()
  await Command.execute('QuickPick.close')
  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeHidden()
}

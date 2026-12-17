import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-go-to-symbol'

export const test: Test = async ({ Command, expect, Locator, QuickPick, TitleBarMenuBar }) => {
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  const commandCenterItem = Locator('.QuickPickItem', { hasText: 'Go to Symbol in Editor' })
  await QuickPick.selectItem('Go to Symbol in Editor')

  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeVisible()
  await expect(commandCenterItem).toHaveCount(0)
  await Command.execute('QuickPick.close')
  await expect(quickPick).toBeHidden()
}

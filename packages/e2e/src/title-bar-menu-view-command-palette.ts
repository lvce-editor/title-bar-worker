import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-command-palette'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await selectViewMenuItem({ expect, Locator, TitleBarMenuBar }, 0, 'Command Palette')

  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeVisible()
  const targetLocator = Locator('[name="QuickPickInput"]')
  await expect(targetLocator).toHaveValue('>')
  await Command.execute('QuickPick.close')
  await expect(quickPick).toBeHidden()
}

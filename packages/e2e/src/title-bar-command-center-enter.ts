import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-enter'

export const test: Test = async ({ Command, expect, Locator }) => {
  await showCommandCenter({ Command, expect, Locator })

  await Command.execute('TitleBar.handleCommandCenterKeyDown', 'Enter')

  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeVisible()
  await Command.execute('QuickPick.close')
}

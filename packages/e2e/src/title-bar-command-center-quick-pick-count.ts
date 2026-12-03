import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-quick-pick-count'

export const test: Test = async ({ Command, expect, Locator }) => {
  await openCommandCenter({ Command, expect, Locator })

  const quickPickItem = Locator('.QuickPickItem')
  await expect(quickPickItem).toHaveCount(7)
  await Command.execute('QuickPick.close')
}

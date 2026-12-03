import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-run-task'

export const test: Test = async ({ Command, expect, Locator, QuickPick }) => {
  await openCommandCenter({ Command, expect, Locator })

  await QuickPick.selectItem('Run Task')

  await QuickPick.setValue('>Help: About')
  const quickPickItem = Locator('.QuickPickItem', { hasText: 'Help: About' })
  await expect(quickPickItem).toBeVisible()
  await Command.execute('QuickPick.close')
}

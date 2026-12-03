import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-start-debugging'

export const test: Test = async ({ Command, expect, Locator, QuickPick }) => {
  await openCommandCenter({ Command, expect, Locator })

  await QuickPick.selectItem('Start Debugging')

  const runAndDebug = Locator('.RunAndDebug')
  await expect(runAndDebug).toBeVisible()
}

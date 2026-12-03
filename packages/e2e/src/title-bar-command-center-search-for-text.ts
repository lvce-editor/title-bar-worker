import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-search-for-text'

export const test: Test = async ({ Command, expect, Locator, QuickPick }) => {
  await openCommandCenter({ Command, expect, Locator })

  await QuickPick.selectItem('Search for Text')

  const search2 = Locator('.Search')
  await expect(search2).toBeVisible()
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-search-for-text'

export const test: Test = async ({ expect, Locator, QuickPick, TitleBarMenuBar }) => {
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  await QuickPick.selectItem('Search for Text')

  const search2 = Locator('.Search')
  await expect(search2).toBeVisible()
}

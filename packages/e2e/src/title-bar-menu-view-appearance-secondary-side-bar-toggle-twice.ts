import type { Test } from '@lvce-editor/test-with-playwright'
import { clickAppearanceMenuItem } from './_title-bar-menu-view-appearance-shared.js'

export const name = 'title-bar-menu-view-appearance-secondary-side-bar-toggle-twice'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  const secondarySideBar = Locator('.SecondarySideBar')
  await Command.execute('Layout.hideSecondarySideBar')

  await clickAppearanceMenuItem({ expect, Locator, TitleBarMenuBar }, 'Secondary Side Bar', 6)
  await expect(secondarySideBar).toBeVisible()
  await clickAppearanceMenuItem({ expect, Locator, TitleBarMenuBar }, 'Secondary Side Bar', 6)

  await expect(secondarySideBar).toBeHidden()
}

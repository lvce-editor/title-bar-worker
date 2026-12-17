import type { Test } from '@lvce-editor/test-with-playwright'
import { clickAppearanceMenuItem } from './_title-bar-menu-view-appearance-shared.js'

export const name = 'title-bar-menu-view-appearance-primary-side-bar-show'

export const test: Test = async ({ expect, Layout, Locator, TitleBarMenuBar }) => {
  const sideBar = Locator('.SideBar:not(.SecondarySideBar)')
  await Layout.hideSideBar()
  await expect(sideBar).toBeHidden()

  await clickAppearanceMenuItem({ expect, Locator, TitleBarMenuBar }, 'Primary Side Bar', 5)

  await expect(sideBar).toBeVisible()
}

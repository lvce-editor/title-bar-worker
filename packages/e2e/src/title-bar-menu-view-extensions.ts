import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-extensions'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await selectViewMenuItem({ expect, Locator, TitleBarMenuBar }, 10, 'Extensions')

  const secondarySideBar = Locator('.SideBar:not(.SecondarySideBar)')
  await expect(secondarySideBar).toBeVisible()
  const sideBarTitleAreaTitle = Locator('.SideBarTitleAreaTitle')
  await expect(sideBarTitleAreaTitle).toHaveText('Extensions: Installed')
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-explorer'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await Command.execute('Layout.hideSideBar')
  await selectViewMenuItem({ Command, expect, Locator, TitleBarMenuBar }, 6, 'Explorer')

  const secondarySideBar = Locator('.SideBar:not(.SecondarySideBar)')
  await expect(secondarySideBar).toBeVisible()
  const sideBarTitleAreaTitle = Locator('.SideBarTitleAreaTitle')
  await expect(sideBarTitleAreaTitle).toHaveText('Explorer')
}

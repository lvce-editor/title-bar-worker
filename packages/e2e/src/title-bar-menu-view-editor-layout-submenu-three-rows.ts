import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-view-editor-layout-submenu-three-rows'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight({ times: 3 })
  await TitleBarMenuBar.handleKeyArrowDown()
  await TitleBarMenuBar.handleMenuClick(0, 4)

  const item = Locator('#Menu-1 .MenuItem', { hasText: 'Three Rows' })
  await expect(item).toBeVisible()
}

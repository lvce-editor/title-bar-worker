import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-view-editor-layout-submenu-split-right'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowDown()
  await TitleBarMenuBar.handleMenuClick(0, 4)

  const item = Locator('#Menu-1 .MenuItem', { hasText: 'Split Right' })
  await expect(item).toBeVisible()
  await TitleBarMenuBar.handleMenuClick(1, 3)
  await expect(item).toBeHidden()
  const editorGroups = Locator('.EditorGroup')
  const verticalGroups = Locator('.EditorGroupsVertical')
  await expect(editorGroups).toHaveCount(2)
  await expect(verticalGroups).toHaveCount(1)
}

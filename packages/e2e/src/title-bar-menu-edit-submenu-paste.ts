import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-edit-submenu-paste'

// Requires the integrated editor title bar and its active menu and focus state.
export const skip = 1

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  // arrange
  const titleBarItemEdit = Locator('.TitleBarTopLevelEntry', {
    hasText: 'Edit',
  })

  // act - open Edit menu
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight()
  await expect(titleBarItemEdit).toHaveAttribute('id', 'TitleBarEntryActive')
  await TitleBarMenuBar.handleKeyArrowDown()

  // assert - Edit menu is visible
  const editMenu = Locator('#Menu-0')
  await expect(editMenu).toBeVisible()

  // act - trigger "Paste"
  const menuItemPaste = Locator('.MenuItem', { hasText: 'Paste' })
  await Command.execute('TitleBar.handleMenuClick', 0, 5)

  // assert - verify action was triggered
  await expect(menuItemPaste).toBeHidden()
}

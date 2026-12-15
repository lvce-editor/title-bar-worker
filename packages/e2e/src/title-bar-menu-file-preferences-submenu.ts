import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-file-preferences-submenu'

// File menu index 11 is Preferences, counting separators (after Auto Save).
const preferencesIndex = 11

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  // act - open File menu
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowDown()

  // assert - File menu is visible and lists Preferences as a submenu
  const fileMenu = Locator('#Menu-0')
  await expect(fileMenu).toBeVisible()
  const preferencesItem = Locator('#Menu-0 .MenuItem', { hasText: 'Preferences' })
  await expect(preferencesItem).toBeVisible()

  // act - open Preferences submenu
  await TitleBarMenuBar.handleMenuClick(0, preferencesIndex)

  // assert - submenu lists the supported preference entries
  const submenu = Locator('#Menu-1')
  await expect(submenu).toBeVisible()
  for (const label of ['Settings', 'Extensions', 'Keyboard Shortcuts', 'Color Theme']) {
    const submenuItem = Locator('#Menu-1 .MenuItem', { hasText: label })
    await expect(submenuItem).toBeVisible()
  }
}

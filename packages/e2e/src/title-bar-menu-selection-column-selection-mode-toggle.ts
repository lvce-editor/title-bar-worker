import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-selection-column-selection-mode-toggle'

const columnSelectionModeMenuItemIndex = 17

const openSelectionMenu = async (TitleBarMenuBar): Promise<void> => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight({ times: 2 })
  await TitleBarMenuBar.handleKeyArrowDown()
}

export const test: Test = async ({ expect, Locator, Settings, TitleBarMenuBar }) => {
  await Settings.update({
    'editor.columnSelection': false,
  })

  const columnSelectionMode = Locator('#Menu-0 .MenuItem', { hasText: 'Column Selection Mode' })

  await openSelectionMenu(TitleBarMenuBar)
  await expect(columnSelectionMode).toHaveAttribute('aria-checked', 'false')

  await TitleBarMenuBar.handleMenuClick(0, columnSelectionModeMenuItemIndex)
  await expect(columnSelectionMode).toBeHidden()

  await openSelectionMenu(TitleBarMenuBar)
  await expect(columnSelectionMode).toHaveAttribute('aria-checked', 'true')

  await TitleBarMenuBar.handleMenuClick(0, columnSelectionModeMenuItemIndex)

  await openSelectionMenu(TitleBarMenuBar)
  await expect(columnSelectionMode).toHaveAttribute('aria-checked', 'false')

  await TitleBarMenuBar.handleKeyEscape()
  await expect(columnSelectionMode).toBeHidden()

  await Settings.update({
    'editor.columnSelection': false,
  })
}

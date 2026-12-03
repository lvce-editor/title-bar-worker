import type { Test } from '@lvce-editor/test-with-playwright'
import { expectMenuKeyBinding } from './shared/menuKeyBindings.ts'

export const name = 'title-bar-menu-selection-keybindings'
export const skip = 1 // TODO enable when @lvce-editor/server includes Layout.getKeyBindings

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowDown()

  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Select All', 'Ctrl+A')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Copy Line Down', 'Ctrl+Shift+D')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Move Line Up', 'Ctrl+Shift+UpArrow')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Move Line Down', 'Ctrl+Shift+DownArrow')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Add Cursor Above', 'Alt+Shift+UpArrow')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Add Cursor Below', 'Alt+Shift+DownArrow')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Select All Occurrences', 'Alt+F3')
}

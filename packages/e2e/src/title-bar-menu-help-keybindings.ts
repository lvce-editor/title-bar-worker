import type { Test } from '@lvce-editor/test-with-playwright'
import { expectMenuKeyBinding } from './shared/menuKeyBindings.ts'

export const name = 'title-bar-menu-help-keybindings'
export const skip = 1 // TODO enable when @lvce-editor/server includes Layout.getKeyBindings

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyEnd()
  await TitleBarMenuBar.handleKeyArrowDown()

  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Show All Commands', 'Ctrl+Shift+P')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Toggle Developer Tools', 'Ctrl+Shift+I')
}

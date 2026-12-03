import type { Test } from '@lvce-editor/test-with-playwright'
import { expectMenuKeyBinding } from './shared/menuKeyBindings.ts'

export const name = 'title-bar-menu-file-keybindings'
export const skip = 1 // TODO enable when @lvce-editor/server includes Layout.getKeyBindings

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowDown()

  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'New File', 'Ctrl+N')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'New Window', 'Ctrl+Shift+N')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Open File', 'Ctrl+O')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Save', 'Ctrl+S')
}

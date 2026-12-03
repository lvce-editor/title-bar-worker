import type { Test } from '@lvce-editor/test-with-playwright'
import { expectMenuKeyBinding } from './shared/menuKeyBindings.ts'

export const name = 'title-bar-menu-view-keybindings'
export const skip = 1 // TODO enable when @lvce-editor/server includes Layout.getKeyBindings

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowDown()

  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Command Palette', 'Ctrl+Shift+P')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Explorer', 'Ctrl+Shift+E')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Search', 'Ctrl+Shift+F')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Source Control', 'Ctrl+Shift+G')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Run', 'Ctrl+Shift+D')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Extensions', 'Ctrl+Shift+X')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Problems', 'Ctrl+Shift+M')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Output', 'Ctrl+Shift+U')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-0', 'Terminal', 'Ctrl+`')
}

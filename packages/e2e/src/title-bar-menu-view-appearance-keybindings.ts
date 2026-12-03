import type { Test } from '@lvce-editor/test-with-playwright'
import { expectMenuKeyBinding } from './shared/menuKeyBindings.ts'

export const name = 'title-bar-menu-view-appearance-keybindings'
export const skip = 1 // TODO enable when @lvce-editor/server includes Layout.getKeyBindings

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.focus()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowRight()
  await TitleBarMenuBar.handleKeyArrowDown()
  await Command.execute('TitleBar.handleMenuClick', 0, 3)

  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Full Screen', 'F11')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Primary Side Bar', 'Ctrl+B')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Secondary Side Bar', 'Ctrl+Alt+B')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Panel', 'Ctrl+J')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Zoom In', 'Ctrl+=')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Zoom Out', 'Ctrl+-')
  await expectMenuKeyBinding({ expect, Locator }, '#Menu-1', 'Reset Zoom', 'Ctrl+NumPad0')
}

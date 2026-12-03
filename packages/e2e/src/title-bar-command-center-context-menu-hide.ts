import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-context-menu-hide'

export const test: Test = async ({ Command, ContextMenu, expect, Locator, TitleBarMenuBar }) => {
  const commandCenter = await showCommandCenter({ Command, expect, Locator })

  await TitleBarMenuBar.handleContextMenu(2, 0, 0)
  await ContextMenu.selectItem('Command Center')

  await expect(commandCenter).toHaveCount(0)
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-hide'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  const commandCenter = await showCommandCenter({ expect, Locator, TitleBarMenuBar })

  await TitleBarMenuBar.hideCommandCenter()

  await expect(commandCenter).toHaveCount(0)
}

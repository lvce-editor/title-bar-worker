import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-show'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  const commandCenter = await showCommandCenter({ expect, Locator, TitleBarMenuBar })

  await expect(commandCenter).toHaveText('Search')
}

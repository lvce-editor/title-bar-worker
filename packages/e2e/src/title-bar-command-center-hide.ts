import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-hide'

export const test: Test = async ({ Command, expect, Locator }) => {
  const commandCenter = await showCommandCenter({ Command, expect, Locator })

  await Command.execute('TitleBar.hideCommandCenter', 0)

  await expect(commandCenter).toHaveCount(0)
}

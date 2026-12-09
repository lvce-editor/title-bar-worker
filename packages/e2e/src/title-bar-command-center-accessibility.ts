import type { Test } from '@lvce-editor/test-with-playwright'
import { showCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-accessibility'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  const commandCenter = await showCommandCenter({ expect, Locator, TitleBarMenuBar })

  await expect(commandCenter).toHaveAttribute('aria-label', 'Command Center')
  await expect(commandCenter).toHaveAttribute('role', 'button')
  await expect(commandCenter).toHaveAttribute('tabindex', '0')
}

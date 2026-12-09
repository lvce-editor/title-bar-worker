import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-command-center-hidden'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await TitleBarMenuBar.hideCommandCenter()
  const commandCenter = Locator('.TitleBarCommandCenter')

  await expect(commandCenter).toHaveCount(0)
}

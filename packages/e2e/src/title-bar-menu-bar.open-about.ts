import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-bar.open-about'

// Requires the full editor About dialog invoked from the Help menu.
export const skip = 1

export const test: Test = async ({ About, expect, Locator }) => {
  // act
  await About.show()

  // assert
  const dialogContent = Locator('.DialogContent')
  await expect(dialogContent).toBeVisible()
  const infoIcon = dialogContent.locator('.DialogInfoIcon')
  await expect(infoIcon).toBeVisible()
}

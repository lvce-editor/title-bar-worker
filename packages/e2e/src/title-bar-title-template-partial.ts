import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-title-template-partial'

// Requires the integrated editor title bar and its active menu and focus state.
export const skip = true

export const test: Test = async ({ expect, FileSystem, Locator, TitleBarMenuBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Workspace.setUri(`${tmpDir}/my-project`)

  // act - set a template with a variable that doesn't exist
  await TitleBarMenuBar.setTitleTemplate('${folderName} - ${unknownVariable}')

  // assert - the unknown variable should be left as-is
  const title = Locator('.TitleBarTitle')
  await expect(title).toBeVisible()
  await expect(title).toHaveText('my-project - ${unknownVariable}')
}

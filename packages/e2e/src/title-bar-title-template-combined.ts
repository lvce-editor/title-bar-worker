import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-title-template-combined'

// Requires the integrated editor title bar and its active menu and focus state.
export const skip = true

export const test: Test = async ({ expect, FileSystem, Locator, TitleBarMenuBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Workspace.setUri(`${tmpDir}/my-project`)

  // act
  await TitleBarMenuBar.setTitleTemplate('${appName} - ${folderName}')

  // assert
  const title = Locator('.TitleBarTitle')
  await expect(title).toBeVisible()
  await expect(title).toHaveText('Lvce Editor - my-project')
}

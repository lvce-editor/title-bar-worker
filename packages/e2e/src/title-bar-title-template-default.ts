import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-title-template-default'

// Requires the workbench to load its default window title template before testing the integrated title bar.
export const skip = true

export const test: Test = async ({ expect, FileSystem, Locator, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Workspace.setUri(`${tmpDir}/my-project`)

  // assert - default template should be ${folderName}
  const title = Locator('.TitleBarTitle')
  await expect(title).toBeVisible()
  await expect(title).toHaveText('my-project')
}

import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-clear-highlight-on-editor-click'

// Requires the integrated editor title bar and its active menu and focus state.
export const skip = 1

export const test: Test = async ({ expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const testFile = `${tmpDir}/clear-title-bar-highlight.txt`
  await FileSystem.writeFile(testFile, 'hello')
  await Main.openUri(testFile)

  const titleBarItemFile = Locator('.TitleBarTopLevelEntry', { hasText: 'File' })
  await TitleBarMenuBar.toggleIndex(0)

  const menu = Locator('#Menu-0')
  await expect(menu).toBeVisible()

  await TitleBarMenuBar.handleKeyEscape()

  await expect(menu).toBeHidden()
  await expect(titleBarItemFile).toHaveAttribute('id', 'TitleBarEntryActive')

  const editorRows = Locator('.EditorRow')
  await expect(editorRows).toHaveCount(1)
  const editorRow = editorRows.nth(0)
  // eslint-disable-next-line e2e/no-direct-click, @typescript-eslint/no-deprecated -- exercises DOM click handling and focus changes
  await editorRow.click()

  await expect(titleBarItemFile).toHaveAttribute('id', null)
  const titleBarMenuBar = Locator('.TitleBarMenuBar')
  await expect(titleBarMenuBar).toHaveAttribute('aria-activedescendant', '')
  const editorInput = Locator('[name="editor"]')
  await expect(editorInput).toBeFocused()
}

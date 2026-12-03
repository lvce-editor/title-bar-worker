import type { Test } from '@lvce-editor/test-with-playwright'
import { createEndFocusesLastMenuItemTest } from './shared/menuItem.ts'

export const name = 'title-bar-menu-navigation-end-focuses-last-selection-item'

const testMenuNavigation = createEndFocusesLastMenuItemTest(2, 'Select All Occurrences')

export const test: Test = async ({ expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const tmpDir = await FileSystem.getTmpDir({ scheme: 'memfs' })
  const testFile = `${tmpDir}/selection-navigation-end.txt`
  await FileSystem.writeFile(testFile, 'hello')
  await Main.openUri(testFile)
  const editorInput = Locator('.EditorInput textarea')
  await expect(editorInput).toBeFocused()
  await testMenuNavigation({ expect, Locator, TitleBarMenuBar })
}

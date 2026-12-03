import type { Test } from '@lvce-editor/test-with-playwright'
import { createHomeFocusesFirstMenuItemTest } from './shared/menuItem.ts'

export const name = 'title-bar-menu-navigation-home-focuses-first-selection-item'

const testMenuNavigation = createHomeFocusesFirstMenuItemTest(2, 'Select All')

export const test: Test = async ({ expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const tmpDir = await FileSystem.getTmpDir({ scheme: 'memfs' })
  const testFile = `${tmpDir}/selection-navigation-home.txt`
  await FileSystem.writeFile(testFile, 'hello')
  await Main.openUri(testFile)
  const editorInput = Locator('.EditorInput textarea')
  await expect(editorInput).toBeFocused()
  await testMenuNavigation({ expect, Locator, TitleBarMenuBar })
}

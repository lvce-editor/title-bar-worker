import type { Test, TestApi } from '@lvce-editor/test-with-playwright'

export const name = 'title-bar-menu-selection-follows-text-editor-lifecycle'

const expectMenuItemEnabled = async (
  api: Pick<TestApi, 'expect' | 'Locator' | 'TitleBarMenuBar'>,
  menuOffset: number,
  label: string,
  enabled: boolean,
): Promise<void> => {
  await api.TitleBarMenuBar.focus()
  for (let index = 0; index < menuOffset; index++) {
    await api.TitleBarMenuBar.handleKeyArrowRight()
  }
  await api.TitleBarMenuBar.handleKeyArrowDown()
  const item = api.Locator('#Menu-0 .MenuItem', { hasText: label }).nth(0)
  await api.expect(item).toBeVisible()
  await api.expect(item).toHaveAttribute('aria-disabled', enabled ? null : 'true')
  await api.TitleBarMenuBar.handleKeyEscape()
}

export const test: Test = async ({ expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const tmpDir = await FileSystem.getTmpDir({ scheme: 'memfs' })
  const uri = `${tmpDir}/selection-lifecycle.txt`
  await FileSystem.writeFile(uri, 'hello')
  await Main.openUri(uri)
  const editorInput = Locator('.EditorInput textarea')
  await expect(editorInput).toBeVisible()
  await expectMenuItemEnabled({ expect, Locator, TitleBarMenuBar }, 0, 'Save', true)
  await expectMenuItemEnabled({ expect, Locator, TitleBarMenuBar }, 2, 'Select All', true)

  await Main.closeAllEditors()
  await expectMenuItemEnabled({ expect, Locator, TitleBarMenuBar }, 0, 'Save', false)
  await expectMenuItemEnabled({ expect, Locator, TitleBarMenuBar }, 2, 'Select All', false)
}

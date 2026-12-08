import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-go-to-file'

export const test: Test = async ({ expect, FileSystem, Locator, QuickPick, TitleBarMenuBar, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/command-center-file.txt`, 'content')
  await Workspace.setUri(tmpDir)
  await openCommandCenter({ expect, Locator, TitleBarMenuBar })

  await QuickPick.selectItem('Go to File')
  await QuickPick.setValue('command-center-file')
  const quickPickItemLabel = Locator('.QuickPickItemLabel', { hasText: 'command-center-file.txt' })
  await expect(quickPickItemLabel).toBeVisible()
  await QuickPick.selectItem('command-center-file.txt')

  const mainTabSelected = Locator('.MainTabSelected[title$="command-center-file.txt"]')
  await expect(mainTabSelected).toBeVisible()
}

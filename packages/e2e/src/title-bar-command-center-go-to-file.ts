import type { Test } from '@lvce-editor/test-with-playwright'
import { openCommandCenter } from './shared/commandCenter.ts'

export const name = 'title-bar-command-center-go-to-file'

export const test: Test = async ({ Command, expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/command-center-file.txt`, 'content')
  await Workspace.setUri(tmpDir)
  await openCommandCenter({ Command, expect, Locator })

  await QuickPick.selectItem('Go to File')
  await QuickPick.setValue('command-center-file')
  const quickPickItemLabel = Locator('.QuickPickItemLabel', { hasText: 'command-center-file.txt' })
  await expect(quickPickItemLabel).toBeVisible()
  await QuickPick.selectItem('command-center-file.txt')

  const mainTabSelected = Locator('.MainTabSelected[title$="command-center-file.txt"]')
  await expect(mainTabSelected).toBeVisible()
}

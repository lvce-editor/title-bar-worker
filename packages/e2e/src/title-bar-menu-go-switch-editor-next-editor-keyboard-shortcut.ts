import type { Test } from '@lvce-editor/test-with-playwright'
import { arrangeEditors, expectSelectedEditor } from './shared/switchEditor.ts'

export const name = 'title-bar-menu-go-switch-editor-next-editor-keyboard-shortcut'
// Requires multiple open editor tabs and the Go menu integration in the full editor.
export const skip = 1

export const test: Test = async ({ expect, FileSystem, KeyBoard, Locator, Main }) => {
  const files = await arrangeEditors({ FileSystem, Main }, 'next-editor-keyboard-shortcut')
  await Main.selectTab(0, 1)
  await KeyBoard.press('Control+PageDown')
  await expectSelectedEditor({ expect, Locator }, files[2])
}

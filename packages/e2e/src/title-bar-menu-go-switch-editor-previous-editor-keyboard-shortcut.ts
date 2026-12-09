import type { Test } from '@lvce-editor/test-with-playwright'
import { arrangeEditors, expectSelectedEditor } from './shared/switchEditor.ts'

export const name = 'title-bar-menu-go-switch-editor-previous-editor-keyboard-shortcut'
// Requires multiple open editor tabs and the Go menu integration in the full editor.
export const skip = 1

export const test: Test = async ({ expect, FileSystem, KeyBoard, Locator, Main }) => {
  const files = await arrangeEditors({ FileSystem, Main }, 'previous-editor-keyboard-shortcut')
  await Main.selectTab(0, 1)
  await KeyBoard.press('Control+PageUp')
  await expectSelectedEditor({ expect, Locator }, files[0])
}

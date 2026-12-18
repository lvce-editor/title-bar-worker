import type { Test } from '@lvce-editor/test-with-playwright'
import {
  arrangeEditors,
  expectSelectedEditor,
  openSwitchEditorSubmenu,
  selectSwitchEditorItem,
  switchEditorItemIndex,
} from './shared/switchEditor.ts'

export const name = 'title-bar-menu-go-switch-editor-next-editor-wraps'
// Requires multiple open editor tabs and the Go menu integration in the full editor.
export const skip = 1

export const test: Test = async ({ expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const files = await arrangeEditors({ FileSystem, Main }, 'next-editor-wraps')
  await openSwitchEditorSubmenu({ TitleBarMenuBar })
  await selectSwitchEditorItem({ TitleBarMenuBar }, switchEditorItemIndex.nextEditor)
  await expectSelectedEditor({ expect, Locator }, files[0])
}

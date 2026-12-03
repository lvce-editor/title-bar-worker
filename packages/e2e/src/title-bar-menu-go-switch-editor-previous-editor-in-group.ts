import type { Test } from '@lvce-editor/test-with-playwright'
import {
  arrangeEditorsInSecondGroup,
  expectSelectedEditor,
  openSwitchEditorSubmenu,
  selectSwitchEditorItem,
  switchEditorItemIndex,
} from './shared/switchEditor.ts'

export const name = 'title-bar-menu-go-switch-editor-previous-editor-in-group'
// Requires multiple open editor tabs and the Go menu integration in the full editor.
export const skip = 1

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, TitleBarMenuBar }) => {
  const files = await arrangeEditorsInSecondGroup({ FileSystem, Main }, 'previous-editor-in-group')
  await Main.selectTab(1, 1)
  await openSwitchEditorSubmenu({ Command, TitleBarMenuBar })
  await selectSwitchEditorItem({ Command }, switchEditorItemIndex.previousEditorInGroup)
  await expectSelectedEditor({ expect, Locator }, files[0])
}

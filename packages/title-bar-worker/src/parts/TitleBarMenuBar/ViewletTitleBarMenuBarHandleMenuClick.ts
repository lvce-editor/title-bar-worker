import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'
import { selectIndexIgnore } from './ViewletTitleBarMenuBarSelectIndexIgnore.ts'
import { selectIndexNone } from './ViewletTitleBarMenuBarSelectIndexNone.ts'
import { selectIndexRestoreEditorFocus } from './ViewletTitleBarMenuBarSelectIndexRestoreEditorFocus.ts'
import { selectIndexRestoreFocus } from './ViewletTitleBarMenuBarSelectIndexRestoreFocus.ts'
import { selectIndexSubMenu } from './ViewletTitleBarMenuBarSelectIndexSubMenu.ts'

export const handleMenuClick = async (state: TitleBarMenuBarState, level: number, index: number): Promise<TitleBarMenuBarState> => {
  const { menus } = state
  const menu = menus[level]
  // index comes from the renderer and can point past the menu items
  const item = menu.items[index] as (typeof menu.items)[number] | undefined
  if (!item) {
    return state
  }
  switch (item.flags) {
    case MenuItemFlags.Checked:
      return selectIndexNone(state, item)
    case MenuItemFlags.Ignore:
      return selectIndexIgnore(state, item)
    case MenuItemFlags.None:
      return selectIndexNone(state, item)
    case MenuItemFlags.RestoreEditorFocus:
      return selectIndexRestoreEditorFocus(state, item)
    case MenuItemFlags.RestoreFocus:
      return selectIndexRestoreFocus(state, item)
    case MenuItemFlags.SubMenu:
      return selectIndexSubMenu(state, menu, index)
    case MenuItemFlags.Unchecked:
      return selectIndexNone(state, item)
    default:
      return state
  }
}

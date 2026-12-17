import type { IMenu } from '../IMenu/IMenu.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as AddMenuEntryKeyBindings from '../AddMenuEntryKeyBindings/AddMenuEntryKeyBindings.ts'
import { getSubMenuBounds } from '../GetSubMenuBounds/GetSubMenuBounds.ts'
import * as MenuEntries from '../MenuEntries/MenuEntries.ts'

export const selectIndexSubMenu = async (
  state: TitleBarMenuBarState,
  menu: IMenu,
  index: number,
  shouldBeFocused = false,
): Promise<TitleBarMenuBarState> => {
  const { maxMenuRecentEntries, menus } = state
  const { items, level } = menu
  const item = items[index]
  if (!item.id) {
    return state
  }
  const rawSubMenuEntries = await MenuEntries.getMenuEntriesWithRecentLimit(item.id, maxMenuRecentEntries)
  const subMenuEntries = await AddMenuEntryKeyBindings.addMenuEntryKeyBindings(rawSubMenuEntries)
  const bounds = await getSubMenuBounds(state, menu, index, subMenuEntries)
  const subMenu = {
    ...bounds,
    focusedIndex: shouldBeFocused ? 0 : -1,
    items: subMenuEntries,
    level: level + 1,
  }
  const newParentMenu = {
    ...menu,
    expanded: true,
    focusedIndex: index,
  }
  const newMenus = [...menus.slice(0, level), newParentMenu, subMenu]
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- title bar commands run through wrapSerialCommand (TitleBarMenuBarStates.wrapCommand), so no other serial command updates this view's state while awaiting
    ...state,
    menus: newMenus,
  }
}

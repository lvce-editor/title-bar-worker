import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import type { TitleBarEntry, TitleBarEntryId } from '../TitleBarEntry/TitleBarEntry.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as AddMenuEntryKeyBindings from '../AddMenuEntryKeyBindings/AddMenuEntryKeyBindings.ts'
import * as GetMenuEntries2 from '../GetMenuEntries2/GetMenuEntries2.ts'
import * as GetNavigableTitleBarEntries from '../GetNavigableTitleBarEntries/GetNavigableTitleBarEntries.ts'
import * as GetTotalWidth from '../GetTotalWidth/GetTotalWidth.ts'
import { isOverflowTitleBarEntry } from '../GetVisibleTitleBarEntries/GetVisibleTitleBarEntries.ts'
import * as Menu from '../Menu/Menu.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'

const getOverflowMenuItems = (hiddenEntries: readonly TitleBarEntry[]): readonly MenuEntry[] => {
  return hiddenEntries.map((entry) => ({
    command: '',
    flags: MenuItemFlags.SubMenu,
    id: entry.id,
    label: entry.label,
  }))
}

export const openMenuAtIndex = async (state: TitleBarMenuBarState, index: number, shouldBeFocused: boolean): Promise<TitleBarMenuBarState> => {
  const { iconWidth, platform, titleBarHeight, x } = state
  const titleBarEntries = GetNavigableTitleBarEntries.getNavigableTitleBarEntries(state)
  // TODO race conditions
  // TODO send renderer process
  // 1. open menu, items to show
  // 2. focus menu
  const titleBarEntry = titleBarEntries[index] as (typeof titleBarEntries)[number] | undefined
  if (!titleBarEntry) {
    return state
  }
  let rawItems: readonly MenuEntry[]
  let menuId: TitleBarEntryId | undefined
  const isOverflow = isOverflowTitleBarEntry(titleBarEntry)
  if (isOverflow) {
    rawItems = getOverflowMenuItems(titleBarEntry.hiddenEntries)
    menuId = undefined
  } else {
    if (titleBarEntry.id === undefined) {
      return {
        ...state,
        focusedIndex: index,
        isMenuOpen: true,
        menus: [],
      }
    }
    rawItems = await GetMenuEntries2.getMenuEntries2(state, {
      menuId: titleBarEntry.id,
      platform,
    })
    menuId = titleBarEntry.id
  }
  const items = isOverflow ? rawItems : await AddMenuEntryKeyBindings.addMenuEntryKeyBindings(rawItems)
  const relevantEntries = titleBarEntries.slice(0, index)
  const totalWidths = GetTotalWidth.getTotalWidth(relevantEntries)
  const offset = totalWidths
  // TODO race condition: another menu might already be open at this point

  const menuX = x + offset + iconWidth
  const menuY = titleBarHeight
  const width = Menu.getMenuWidth()
  const height = Menu.getMenuHeight(items)
  const menuFocusedIndex = shouldBeFocused ? Menu.getIndexToFocusNextStartingAt(items, 0) : -1
  const menu = {
    focusedIndex: menuFocusedIndex,
    height,
    id: menuId,
    items,
    level: 0,
    width,
    x: menuX,
    y: menuY,
  }
  const menus = [menu]
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- title bar commands run through wrapSerialCommand (TitleBarMenuBarStates.wrapCommand), so no other serial command updates this view's state while awaiting
    ...state,
    focusedIndex: index,
    isMenuOpen: true,
    menus,
  }
}

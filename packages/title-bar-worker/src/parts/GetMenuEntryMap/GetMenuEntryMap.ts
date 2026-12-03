import type { ContextMenuProps } from '../ContextMenuProps/ContextMenuProps.ts'
import type { ElectronMenuMap } from '../ElectronMenu/ElectronMenu.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'

export const getEntryMap = async (state: TitleBarMenuBarState, menuIds: readonly (string | number)[], platform: number): Promise<ElectronMenuMap> => {
  const map: Record<string | number, readonly MenuEntry[]> = Object.create(null)
  for (const id of menuIds) {
    const entries = await getMenuEntries2(state, {
      menuId: id,
      platform,
    } as ContextMenuProps)
    map[id] = entries
  }
  return map
}

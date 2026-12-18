import * as Assert from '@lvce-editor/assert'
import { MenuItemFlags } from '@lvce-editor/constants'
import type { ElectronMenuCommandMap, ElectronMenuItem, ElectronMenuMap, ElectronMenuResult } from '../ElectronMenu/ElectronMenu.ts'
import * as ToElectronMenuItem from '../ToElectronMenuItem/ToElectronMenuItem.ts'

export const toElectronMenuInternal = (
  commandMap: ElectronMenuCommandMap,
  map: ElectronMenuMap,
  id: string | number,
  electronMenu: ElectronMenuItem[],
): ElectronMenuResult => {
  Assert.object(commandMap)
  Assert.object(map)
  Assert.array(electronMenu)
  const entries = map[id]
  Assert.array(entries)
  for (const entry of entries) {
    if (entry.command) {
      commandMap[entry.label] = {
        args: entry.args,
        command: entry.command,
      }
    }
    const electronEntry = ToElectronMenuItem.toElectronMenuItem(entry)
    if (entry.flags === MenuItemFlags.SubMenu && entry.id !== undefined && (map[entry.id] as (typeof map)[string] | undefined)) {
      toElectronMenuInternal(commandMap, map, entry.id, electronEntry.submenu!)
    }
    electronMenu.push(electronEntry)
  }
  return { commandMap, electronMenu }
}

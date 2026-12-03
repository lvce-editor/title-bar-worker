import type { ElectronMenuCommandMap, ElectronMenuItem, ElectronMenuMap, ElectronMenuResult } from '../ElectronMenu/ElectronMenu.ts'
import * as ToElectronMenuInternal from '../ToElectronMenuInternal/ToElectronMenuInternal.ts'

export const toElectronMenu = (map: ElectronMenuMap, rootId: number): ElectronMenuResult => {
  const electronMenu: ElectronMenuItem[] = []
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, rootId, electronMenu)
  return { commandMap, electronMenu }
}

import { MainProcess } from '@lvce-editor/rpc-registry'
import type { ElectronMenuItem } from '../ElectronMenu/ElectronMenu.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { getEntryMap } from '../GetMenuEntryMap/GetMenuEntryMap.ts'
import { getMenuIds } from '../GetMenuIds/GetMenuIds.ts'
import { initializeMainProcess } from '../InitializeMainProcess/InitializeMainProcess.ts'
import * as MenuEntryId from '../MenuEntryId/MenuEntryId.ts'
import * as ToElectronMenu from '../ToElectronMenu/ToElectronMenu.ts'

const setItems = async (items: readonly ElectronMenuItem[]): Promise<void> => {
  await initializeMainProcess()
  return MainProcess.invoke('ElectronApplicationMenu.setItems', items)
}

export const hydrate = async (state: TitleBarMenuBarState): Promise<TitleBarMenuBarState> => {
  const { platform } = state
  const ids = getMenuIds()
  const map = await getEntryMap(state, ids, platform)
  const { commandMap, electronMenu } = ToElectronMenu.toElectronMenu(map, MenuEntryId.TitleBar)
  await setItems(electronMenu)
  // TODO get all menu items
  // TODO send menu items to electron
  // TODO add listener for when menu items change
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- title bar commands run through wrapSerialCommand (TitleBarMenuBarStates.wrapCommand), so no other serial command updates this view's state while awaiting
    ...state,
    commandMap,
  }
}

import { MenuEntryId } from '@lvce-editor/constants'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import {
  MenuIdAlignPanel,
  MenuIdAppearance,
  MenuIdEditorLayout,
  MenuIdPreferences,
  MenuIdSwitchEditor,
  MenuIdSwitchGroup,
} from '../GetMenuIds/GetMenuIds.ts'
import * as MenuEntriesAppearance from '../MenuEntriesAppearance/MenuEntriesAppearance.ts'
import * as MenuEntriesEdit from '../MenuEntriesEdit/MenuEntriesEdit.ts'
import * as MenuEntriesEditorLayout from '../MenuEntriesEditorLayout/MenuEntriesEditorLayout.ts'
import * as MenuEntriesFile from '../MenuEntriesFile/MenuEntriesFile.ts'
import * as MenuEntriesGo from '../MenuEntriesGo/MenuEntriesGo.ts'
import * as MenuEntriesHelp from '../MenuEntriesHelp/MenuEntriesHelp.ts'
import * as MenuEntriesOpenRecent from '../MenuEntriesOpenRecent/MenuEntriesOpenRecent.ts'
import * as MenuEntriesPreferences from '../MenuEntriesPreferences/MenuEntriesPreferences.ts'
import * as MenuEntriesRun from '../MenuEntriesRun/MenuEntriesRun.ts'
import * as MenuEntriesSelection from '../MenuEntriesSelection/MenuEntriesSelection.ts'
import * as MenuEntriesTerminal from '../MenuEntriesTerminal/MenuEntriesTerminal.ts'
import * as MenuEntriesTitleBar from '../MenuEntriesTitleBar/MenuEntriesTitleBar.ts'
import * as MenuEntriesView from '../MenuEntriesView/MenuEntriesView.ts'
import { VError } from '../VError/VError.ts'

type MenuProvider = (...args: readonly never[]) => readonly MenuEntry[] | Promise<readonly MenuEntry[]>

const getFn = (id: string | number): MenuProvider | undefined => {
  switch (id) {
    case MenuEntryId.Edit:
      return MenuEntriesEdit.getMenuEntries
    case MenuEntryId.File:
      return MenuEntriesFile.getMenuEntries
    case MenuEntryId.Go:
      return MenuEntriesGo.getMenuEntries
    case MenuEntryId.Help:
      return MenuEntriesHelp.getMenuEntries
    case MenuEntryId.OpenRecent:
      return MenuEntriesOpenRecent.getMenuEntries
    case MenuEntryId.Run:
      return MenuEntriesRun.getMenuEntries
    case MenuEntryId.Selection:
      return MenuEntriesSelection.getMenuEntries
    case MenuEntryId.Terminal:
      return MenuEntriesTerminal.getMenuEntries
    case MenuEntryId.TitleBar:
      return MenuEntriesTitleBar.getMenuEntries
    case MenuEntryId.View:
      return MenuEntriesView.getMenuEntries
    case MenuIdAlignPanel:
      return MenuEntriesAppearance.getAlignPanelMenuEntries
    case MenuIdAppearance:
      return MenuEntriesAppearance.getMenuEntries
    case MenuIdEditorLayout:
      return MenuEntriesEditorLayout.getMenuEntries
    case MenuIdPreferences:
      return MenuEntriesPreferences.getMenuEntries
    case MenuIdSwitchEditor:
      return MenuEntriesGo.getMenuEntriesSwitchEditor
    case MenuIdSwitchGroup:
      return MenuEntriesGo.getMenuEntriesSwitchGroup
    default:
      return undefined
  }
}

export const getMenuEntries = async (id: string | number, ...args: readonly unknown[]): Promise<readonly MenuEntry[]> => {
  try {
    const fn = getFn(id) as (...params: readonly unknown[]) => ReturnType<MenuProvider>
    if (id === MenuEntryId.OpenRecent) {
      return fn(args[0])
    }
    return fn(...args)
  } catch (error) {
    throw new VError(error, `Failed to load menu entries for id ${id}`)
  }
}

export const getMenuEntriesWithRecentLimit = async (id: string | number, maxMenuRecentEntries: number): Promise<readonly MenuEntry[]> => {
  if (id === MenuEntryId.OpenRecent) {
    return getMenuEntries(id, maxMenuRecentEntries)
  }
  return getMenuEntries(id)
}

import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as Diff3 from '../Diff3/Diff3.ts'
import * as ExecuteMenuItemCommand from '../ExecuteMenuItemCommand/ExecuteMenuItemCommand.ts'
import * as Render3 from '../Render3/Render3.ts'
import * as TitleBarMenuBarStates from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

export const selectIndexRestoreFocus = async (state: TitleBarMenuBarState, item: MenuEntry): Promise<TitleBarMenuBarState> => {
  const { uid } = state
  const storedState = TitleBarMenuBarStates.find(uid)
  if (storedState) {
    // Close the menu before running the command. A render during its await bumps the state generation, and the
    // serial command result is then discarded, which would leave the menu open with stale entries.
    const closedState = {
      ...storedState.newState,
      isMenuOpen: false,
      menus: [],
    }
    TitleBarMenuBarStates.set(uid, storedState.oldState, closedState, closedState)
    if (storedState.newState.menus.length > 0) {
      const commands = await Render3.render3(uid, Diff3.diff3(uid))
      await RendererWorker.invoke('Viewlet.applyCommands', commands)
    }
  }
  await ExecuteMenuItemCommand.executeMenuItemCommand(item)
  const latestState = TitleBarMenuBarStates.find(uid)?.newState ?? state
  return {
    ...latestState,
    isMenuOpen: false,
    menus: [],
  }
}

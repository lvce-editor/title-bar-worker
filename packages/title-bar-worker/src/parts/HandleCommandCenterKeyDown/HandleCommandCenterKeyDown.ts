import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as HandleCommandCenterClick from '../HandleCommandCenterClick/HandleCommandCenterClick.ts'

const commandCenterKeys = ['Enter', ' ', 'Space']

export const handleCommandCenterKeyDown = async (state: TitleBarMenuBarState, key: string): Promise<TitleBarMenuBarState> => {
  if (!commandCenterKeys.includes(key)) {
    return state
  }
  return HandleCommandCenterClick.handleCommandCenterClick(state)
}

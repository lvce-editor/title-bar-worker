import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as TitleBarMenuBarStates from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

export const setWindowFocused = (state: TitleBarMenuBarState, windowFocused: boolean): TitleBarMenuBarState => {
  const { windowFocused: currentWindowFocused } = state
  if (currentWindowFocused === windowFocused) {
    return state
  }
  return {
    ...state,
    windowFocused,
  }
}

export const set = TitleBarMenuBarStates.wrapCommand(setWindowFocused)

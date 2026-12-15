import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'

export const isEqual = (oldState: TitleBarMenuBarState, newState: TitleBarMenuBarState): boolean => {
  return (
    oldState.commandCenterEnabled === newState.commandCenterEnabled &&
    oldState.titleBarEntries === newState.titleBarEntries &&
    oldState.titleBarMenuBarEnabled === newState.titleBarMenuBarEnabled &&
    oldState.showSideBarThings === newState.showSideBarThings &&
    oldState.width === newState.width &&
    oldState.focusedIndex === newState.focusedIndex &&
    oldState.isMenuOpen === newState.isMenuOpen &&
    oldState.title === newState.title &&
    oldState.windowFocused === newState.windowFocused &&
    oldState.workspaceUri === newState.workspaceUri
  )
}

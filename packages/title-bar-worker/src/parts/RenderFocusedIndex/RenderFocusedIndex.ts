import { ViewletCommand } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'

export const renderFocusedIndex = (oldState: TitleBarMenuBarState, newState: TitleBarMenuBarState): RenderCommand | readonly [] => {
  if (newState.focusedIndex === -1) {
    return []
  }
  return [ViewletCommand.FocusSelector, newState.uid, '.TitleBarMenuBar']
}

import { ViewletCommand, WhenExpression } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'

export const renderFocusContext = (oldState: TitleBarMenuBarState, newState: TitleBarMenuBarState): RenderCommand => {
  const { uid } = newState
  return [ViewletCommand.SetFocusContext, uid, WhenExpression.FocusTitleBarMenuBar]
}

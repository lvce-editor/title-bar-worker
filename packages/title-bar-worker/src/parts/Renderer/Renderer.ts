import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'

export interface Renderer {
  (oldState: TitleBarMenuBarState, newState: TitleBarMenuBarState): RenderCommand | readonly RenderCommand[]
}

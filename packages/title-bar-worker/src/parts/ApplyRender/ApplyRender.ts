import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as GetRenderer from '../GetRenderer/GetRenderer.ts'

export const applyRender = (
  oldState: TitleBarMenuBarState,
  newState: TitleBarMenuBarState,
  diffResult: readonly number[],
): readonly RenderCommand[] => {
  const commands: RenderCommand[] = []
  for (const item of diffResult) {
    const fn = GetRenderer.getRenderer(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      if (item === DiffType.RenderMenus) {
        commands.push(...(result as readonly RenderCommand[]))
      } else {
        commands.push(result as RenderCommand)
      }
    }
  }
  return commands
}

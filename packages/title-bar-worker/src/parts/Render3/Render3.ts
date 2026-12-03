import { ViewletCommand } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as Diff3 from '../Diff3/Diff3.ts'
import * as DiffModules3 from '../DiffModules3/DiffModules3.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as GetRenderer3 from '../GetRenderer3/GetRenderer3.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'
import * as TitleBarMenuBarStates from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

const isLayoutCommand = (command: RenderCommand): boolean =>
  [ViewletCommand.SetFocusContext, ViewletCommand.FocusSelector, 'Viewlet.setWidgets'].includes(command[0])

const renderDirect = async (uid: number, commands: readonly RenderCommand[]): Promise<readonly RenderCommand[]> => {
  const rendererWorkerCommands = commands.filter(isLayoutCommand)
  const rendererProcessCommands = commands.filter((command) => !isLayoutCommand(command))
  // An empty batch has nothing to commit; skipping it blocks no other batch.
  if (rendererProcessCommands.length === 0) {
    return rendererWorkerCommands
  }
  const transactionId = await RendererProcess.invoke('Viewlet.queueCommands', uid, rendererProcessCommands)
  return [...rendererWorkerCommands, ['Viewlet.commitPending', uid, transactionId]]
}

export const render3 = async (uid: number, diffResult: readonly number[]): Promise<readonly RenderCommand[]> => {
  // State may change between the renderer worker's diff and render RPCs.
  const pendingDiffs = new Set([...diffResult, ...Diff3.diff3(uid)])
  const { newState: currentState, oldState } = TitleBarMenuBarStates.get(uid)
  const newState = pendingDiffs.has(DiffType.RenderMenus)
    ? { ...currentState, menuRevision: (currentState.menuRevision ?? 0) + 1, menuWidgetInitialized: true }
    : currentState
  TitleBarMenuBarStates.set(uid, newState, newState)
  const commands: RenderCommand[] = []
  for (const item of DiffModules3.numbers) {
    if (!pendingDiffs.has(item)) {
      continue
    }
    const fn = GetRenderer3.getRenderer3(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      if (item === DiffType.RenderMenus) {
        commands.push(...(result as readonly RenderCommand[]))
      } else {
        commands.push(result as RenderCommand)
      }
    }
  }
  // Widget declarations and their focus commands must be reconciled by layout.
  if (RendererProcess.isConnected()) {
    return renderDirect(uid, commands)
  }
  return commands
}

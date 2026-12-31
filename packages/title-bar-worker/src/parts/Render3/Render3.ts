import { ViewletCommand } from '@lvce-editor/constants'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as Diff3 from '../Diff3/Diff3.ts'
import * as DiffModules3 from '../DiffModules3/DiffModules3.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as GetRenderer3 from '../GetRenderer3/GetRenderer3.ts'
import * as GetTitleBarVirtualDom from '../GetTitleBarVirtualDom/GetTitleBarVirtualDom.ts'
import * as TitleBarMenuBarStates from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

// Layout renders a widget reference as soon as it accepts the declaration, even
// when the queued batch is still waiting behind an earlier uncommitted batch.
// Creating the menu root with the declaration keeps that reference attached.
const isLayoutCommand = (command: RenderCommand): boolean =>
  [ViewletCommand.SetFocusContext, ViewletCommand.FocusSelector, 'Viewlet.createFunctionalRoot', 'Viewlet.setWidgets'].includes(command[0])

const isFocusCommand = (command: RenderCommand): boolean => command[0].toLowerCase().includes('focus')

const renderDirect = async (
  uid: number,
  commands: readonly RenderCommand[],
  hasMenuCommands: boolean,
  isFirstRender: boolean,
): Promise<readonly RenderCommand[]> => {
  const rendererWorkerCommands = commands.filter(isLayoutCommand)
  const rendererProcessCommands = commands.filter((command) => !isLayoutCommand(command))
  // An empty batch has nothing to commit; skipping it blocks no other batch.
  if (rendererProcessCommands.length === 0) {
    return rendererWorkerCommands
  }
  // Menus, focus and the first render depend on what renderer worker does with the layout, so they wait for its commit.
  const applyIfMounted = !isFirstRender && !hasMenuCommands && rendererWorkerCommands.length === 0
  const transactionId = await RendererProcess.invoke('Viewlet.queueCommands', uid, rendererProcessCommands, applyIfMounted)
  if (transactionId === 0) {
    // Already applied, or applied together with an earlier batch that is waiting for its commit.
    return rendererWorkerCommands
  }
  const commit: RenderCommand = ['Viewlet.commitPending', uid, transactionId]
  if (!hasMenuCommands) {
    return [...rendererWorkerCommands, commit]
  }
  // Menu focus targets the DOM from this commit. Layout reconciliation used to
  // move it there; menu updates no longer carry a widget declaration.
  return [...rendererWorkerCommands.filter((command) => !isFocusCommand(command)), commit, ...rendererWorkerCommands.filter(isFocusCommand)]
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
  let hasMenuCommands = false
  for (const item of DiffModules3.numbers) {
    if (!pendingDiffs.has(item)) {
      continue
    }
    const fn = GetRenderer3.getRenderer3(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      if (item === DiffType.RenderMenus) {
        hasMenuCommands = true
        commands.push(...(result as readonly RenderCommand[]))
      } else {
        commands.push(result as RenderCommand)
      }
    }
  }
  if (pendingDiffs.has(DiffType.RenderEntries)) {
    // Recorded before any await so that overlapping renders diff against the dom actually sent.
    const renderedTitleBarDom = GetTitleBarVirtualDom.getTitleBarVirtualDom(newState)
    const renderedState = { ...newState, renderedTitleBarDom }
    TitleBarMenuBarStates.set(uid, renderedState, renderedState)
  }
  // Widget declarations and their focus commands must be reconciled by layout.
  if (RendererProcess.isConnected()) {
    return renderDirect(uid, commands, hasMenuCommands, !oldState.menuWidgetInitialized)
  }
  return commands
}

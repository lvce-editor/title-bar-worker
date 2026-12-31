import { ViewletCommand } from '@lvce-editor/constants'
import { diffTree } from '@lvce-editor/virtual-dom-worker'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as GetTitleBarVirtualDom from '../GetTitleBarVirtualDom/GetTitleBarVirtualDom.ts'

// Patch type Add in the virtual dom patch format. The renderer treats a single Add patch as a complete
// replacement (setDom2 semantics), so such a diff is sent as the full dom instead.
const PatchTypeAdd = 6

// Sends the complete dom on the first render, then only the patches from the dom last sent.
// `renderedTitleBarDom` is the dom the renderer has, so patches never diff against a dom it does not hold.
export const renderTitleBar = (oldState: TitleBarMenuBarState, newState: TitleBarMenuBarState): RenderCommand | readonly RenderCommand[] => {
  const dom = GetTitleBarVirtualDom.getTitleBarVirtualDom(newState)
  const oldDom = oldState.renderedTitleBarDom
  if (oldDom === undefined) {
    return [ViewletCommand.SetDom2, newState.uid, dom]
  }
  const patches = diffTree(oldDom, dom)
  if (patches.length === 0) {
    return []
  }
  if (patches.length === 1 && patches[0].type === PatchTypeAdd) {
    return [ViewletCommand.SetDom2, newState.uid, dom]
  }
  return [ViewletCommand.SetPatches, newState.uid, patches]
}

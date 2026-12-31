import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import { getComponentState } from '../GetComponentState/GetComponentState.ts'
import { getTitleBarVirtualDom } from '../GetTitleBarVirtualDom/GetTitleBarVirtualDom.ts'

// The complete dom, independent of what the renderer currently holds.
export const getComponentDom = (uid: number): readonly VirtualDomNode[] => {
  const state = getComponentState(uid)
  return getTitleBarVirtualDom(state)
}

import { VirtualDomElements, AriaRoles } from '@lvce-editor/virtual-dom-worker'
import type { ComputedTitleBarEntry } from '../TitleBarEntry/TitleBarEntry.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetTitleBarMenubarItemsVirtualDom from '../GetTitleBarMenuBarItemsVirtualDom/GetTitleBarMenuBarItemsVirtualDom.ts'
import * as MergeClassNames from '../MergeClassNames/MergeClassNames.ts'

const titleBarMenuBarClassName = MergeClassNames.mergeClassNames(ClassNames.Viewlet, ClassNames.TitleBarMenuBar)

export const getTitleBarMenuBarVirtualDom = (
  menuBarEnabled: boolean,
  visibleItems: readonly ComputedTitleBarEntry[],
  focusedIndex: number,
): readonly VirtualDomNode[] => {
  if (!menuBarEnabled) {
    return []
  }
  return [
    {
      ariaActivedescendant: focusedIndex === -1 ? '' : ClassNames.TitleBarEntryActiveId,
      childCount: visibleItems.length,
      className: titleBarMenuBarClassName,
      onContextMenu: DomEventListenerFunctions.HandleContextMenu,
      onFocusIn: DomEventListenerFunctions.HandleFocusIn,
      onFocusOut: DomEventListenerFunctions.HandleFocusOut,
      onMouseDown: DomEventListenerFunctions.HandleClick,
      onPointerOut: DomEventListenerFunctions.HandlePointerOut,
      onPointerOver: DomEventListenerFunctions.HandlePointerOver,
      role: AriaRoles.MenuBar,
      tabIndex: 0,
      type: VirtualDomElements.Div,
    },
    ...GetTitleBarMenubarItemsVirtualDom.getTitleBarMenuBarItemsVirtualDom(visibleItems),
  ]
}

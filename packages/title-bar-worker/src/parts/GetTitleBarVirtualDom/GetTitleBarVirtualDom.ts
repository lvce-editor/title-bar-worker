import { AriaRoles, PlatformType, VirtualDomElements } from '@lvce-editor/constants'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getCommandCenterVirtualDom } from '../GetCommandCenterVirtualDom/GetCommandCenterVirtualDom.ts'
import { getIcon } from '../GetIcon/GetIcon.ts'
import * as GetTitleBarButtonsVirtualDom from '../GetTitleBarButtonsVirtualDom/GetTitleBarButtonsVirtualDom.ts'
import { getTitleBarIconVirtualDom } from '../GetTitleBarIconVirtualDom/GetTitleBarIconVirtualDom.ts'
import * as GetTitleBarMenuBarVirtualDom from '../GetTitleBarMenuBarVirtualDom/GetTitleBarMenuBarVirtualDom.ts'
import { getTitleVirtualDom } from '../GetTitleVirtualDom/GetTitleVirtualDom.ts'
import { getVisibleTitleBarEntries } from '../GetVisibleTitleBarEntries/GetVisibleTitleBarEntries.ts'
import * as MergeClassNames from '../MergeClassNames/MergeClassNames.ts'
import * as TitleBarStrings from '../TitleBarStrings/TitleBarStrings.ts'

const titleBarClassName = MergeClassNames.mergeClassNames(ClassNames.Viewlet, ClassNames.TitleBar)
const titleBarActiveClassName = MergeClassNames.mergeClassNames(ClassNames.Viewlet, ClassNames.TitleBar, ClassNames.TitleBarActive)

const emptyTitleBarNode: VirtualDomNode = {
  childCount: 0,
  type: VirtualDomElements.Div,
}

export const getTitleBarVirtualDom = (state: TitleBarMenuBarState): readonly VirtualDomNode[] => {
  const {
    assetDir,
    commandCenterEnabled,
    focusedIndex,
    isMenuOpen,
    platform,
    showSideBarThings,
    title,
    titleBarButtons,
    titleBarButtonsEnabled,
    titleBarEntries,
    titleBarIconEnabled,
    titleBarMenuBarEnabled,
    titleBarStyleCustom,
    titleBarTitleEnabled,
    width,
    windowFocused,
  } = state
  if (!titleBarStyleCustom && platform === PlatformType.Electron) {
    return [emptyTitleBarNode]
  }
  const iconSrc = getIcon(assetDir)
  const visibleEntries = getVisibleTitleBarEntries(titleBarEntries, width, focusedIndex, isMenuOpen)
  const titleEnabled = titleBarTitleEnabled && !commandCenterEnabled
  const showSideBar = showSideBarThings !== false
  const childCount =
    Number(showSideBar && titleBarIconEnabled) +
    Number(showSideBar && titleBarMenuBarEnabled) +
    Number(showSideBar && commandCenterEnabled) +
    Number(showSideBar && titleEnabled) +
    Number(titleBarButtonsEnabled)

  return [
    {
      ariaLabel: TitleBarStrings.titleBar(),
      childCount,
      // Only an explicit blur dims the title bar; states without window focus information keep the active styling.
      className: windowFocused === false ? titleBarClassName : titleBarActiveClassName,
      id: 'TitleBar',
      onContextMenu: DomEventListenerFunctions.HandleTitleBarContextMenu,
      role: AriaRoles.ContentInfo,
      type: VirtualDomElements.Div,
    },
    ...getTitleBarIconVirtualDom(showSideBar && titleBarIconEnabled, iconSrc),
    ...GetTitleBarMenuBarVirtualDom.getTitleBarMenuBarVirtualDom(showSideBar && titleBarMenuBarEnabled, visibleEntries, focusedIndex),
    ...getCommandCenterVirtualDom(showSideBar && commandCenterEnabled),
    ...getTitleVirtualDom(showSideBar && titleEnabled, title),
    ...GetTitleBarButtonsVirtualDom.getTitleBarButtonsVirtualDom(titleBarButtonsEnabled, titleBarButtons),
  ]
}

import { terminate } from '@lvce-editor/viewlet-registry'
import * as Create3 from '../Create3/Create3.ts'
import * as Diff3 from '../Diff3/Diff3.ts'
import { hydrate } from '../ElectronApplicationMenu/ElectronApplicationMenu.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'
import * as GetComponentState from '../GetComponentState/GetComponentState.ts'
import * as GetKeyBindings from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'
import * as GetMenuIds from '../GetMenuIds/GetMenuIds.ts'
import * as HandleButtonsClick from '../HandleButtonsClick/HandleButtonsClick.ts'
import { handleClickByName } from '../HandleClickByName/HandleClickByName.ts'
import { handleClickClose } from '../HandleClickClose/HandleClickClose.ts'
import { handleClickMinimize } from '../HandleClickMinimize/HandleClickMinimize.ts'
import { handleClickToggleMaximize } from '../HandleClickToggleMaximize/HandleClickToggleMaximize.ts'
import * as HandleCommandCenterClick from '../HandleCommandCenterClick/HandleCommandCenterClick.ts'
import * as HandleCommandCenterKeyDown from '../HandleCommandCenterKeyDown/HandleCommandCenterKeyDown.ts'
import * as HandleContextMenu from '../HandleContextMenu/HandleContextMenu.ts'
import { handleElectronMenuClick } from '../HandleElectronMenuClick/HandleElectronMenuClick.ts'
import { handleMenuItemClick, handleMenuItemHover } from '../HandleMenuItemEvent/HandleMenuItemEvent.ts'
import * as HandleMessagePort from '../HandleMessagePort/HandleMessagePort.ts'
import * as HandlePointerOut from '../HandlePointerOut/HandlePointerOut.ts'
import * as HandlePointerOver from '../HandlePointerOver/HandlePointerOver.ts'
import * as HandleTitleBarContextMenu from '../HandleTitleBarContextMenu/HandleTitleBarContextMenu.ts'
import { handleWorkspaceChange } from '../HandleWorkspaceChange/HandleWorkspaceChange.ts'
import { hideCommandCenter } from '../HideCommandCenter/HideCommandCenter.ts'
import { hideMenuBar } from '../HideMenuBar/HideMenuBar.ts'
import { loadContent2Command } from '../LoadContent2Command/LoadContent2Command.ts'
import * as Render3 from '../Render3/Render3.ts'
import * as RenderEventListeners from '../RenderEventListeners/RenderEventListeners.ts'
import { resize } from '../Resize/Resize.ts'
import * as SaveState from '../SaveState/SaveState.ts'
import * as SetComponentState from '../SetComponentState/SetComponentState.ts'
import { setPlatform } from '../SetPlatform/SetPlatform.ts'
import * as SetShowSideBarThings from '../SetShowSideBarThings/SetShowSideBarThings.ts'
import { setTitleTemplate } from '../SetTitleTemplate/SetTitleTemplate.ts'
import { setWidth } from '../SetWidth/SetWidth.ts'
import * as SetWindowFocused from '../SetWindowFocused/SetWindowFocused.ts'
import { showCommandCenter } from '../ShowCommandCenter/ShowCommandCenter.ts'
import { showMenuBar } from '../ShowMenuBar/ShowMenuBar.ts'
import { sleep } from '../Sleep/Sleep.ts'
import * as TitleBarMenuBar from '../TitleBarMenuBar/TitleBarMenuBar.ts'
import * as CloseMenu from '../TitleBarMenuBar/ViewletTitleBarMenuBarCloseMenu.ts'
import * as Focus from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocus.ts'
import * as ViewletTitleBarMenuBarFocusFirst from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocusFirst.ts'
import * as ViewletTitleBarMenuBarFocusIndex from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocusIndex.ts'
import * as ViewletTitleBarMenuBarFocusLast from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocusLast.ts'
import * as ViewletTitleBarMenuBarFocusNext from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocusNext.ts'
import * as ViewletTitleBarMenuBarFocusPrevious from '../TitleBarMenuBar/ViewletTitleBarMenuBarFocusPrevious.ts'
import * as ViewletTitleBarMenuBarHandleClick from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleClick.ts'
import * as ViewletTitleBarMenuBarHandleClickAt from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleClickAt.ts'
import * as ViewletTitleBarMenuBarHandleFocus from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleFocus.ts'
import * as ViewletTitleBarMenuBarHandleFocusOut from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleFocusOut.ts'
import * as ViewletTitleBarMenuBarHandleKeyArrowDown from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyArrowDown.ts'
import * as ViewletTitleBarMenuBarHandleKeyArrowLeft from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyArrowLeft.ts'
import * as ViewletTitleBarMenuBarHandleKeyArrowRight from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyArrowRight.ts'
import * as ViewletTitleBarMenuBarHandleKeyArrowUp from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyArrowUp.ts'
import * as ViewletTitleBarMenuBarHandleKeyEnd from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyEnd.ts'
import * as ViewletTitleBarMenuBarHandleKeyEnter from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyEnter.ts'
import * as ViewletTitleBarMenuBarHandleKeyEscape from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyEscape.ts'
import * as ViewletTitleBarMenuBarHandleKeyHome from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyHome.ts'
import * as ViewletTitleBarMenuBarHandleKeySpace from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeySpace.ts'
import * as ViewletTitleBarMenuBarHandleMenuClick from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleMenuClick.ts'
import * as ViewletTitleBarMenuBarHandleMenuMouseLeave from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleMenuMouseLeave.ts'
import * as ViewletTitleBarMenuBarHandleMenuMouseOver from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleMenuMouseOver.ts'
import * as ViewletTitleBarMenuBarHandleMouseOut from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleMouseOut.ts'
import * as ViewletTitleBarMenuBarHandleMouseOver from '../TitleBarMenuBar/ViewletTitleBarMenuBarHandleMouseOver.ts'
import * as ViewletTitleBarMenuBarToggleIndex from '../TitleBarMenuBar/ViewletTitleBarMenuBarToggleIndex.ts'
import * as ViewletTitleBarMenuBarToggleMenu from '../TitleBarMenuBar/ViewletTitleBarMenuBarToggleMenu.ts'
import { getCommandIds, wrapCommand, wrapGetter, wrapNotification } from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'
import { wakeUp } from '../WakeUp/WakeUp.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess = true): Promise<void> =>
  HandleMessagePort.handleMessagePort(port, commandMap, setAsRendererProcess)

export const commandMap = {
  'TitleBar.closeMenu': wrapCommand(CloseMenu.closeMenu),
  'TitleBar.create': TitleBarMenuBar.create,
  'TitleBar.create3': Create3.create3,
  'TitleBar.diff3': Diff3.diff3,
  'TitleBar.focus': wrapCommand(Focus.focus),
  'TitleBar.focusFirst': wrapCommand(ViewletTitleBarMenuBarFocusFirst.focusFirst),
  'TitleBar.focusIndex': wrapCommand(ViewletTitleBarMenuBarFocusLast.focusLast),
  'TitleBar.focusLast': wrapCommand(ViewletTitleBarMenuBarFocusIndex.focusIndex),
  'TitleBar.focusMenuBar': wrapCommand(Focus.focus),
  'TitleBar.focusNext': wrapCommand(ViewletTitleBarMenuBarFocusNext.focusNext),
  'TitleBar.focusPrevious': wrapCommand(ViewletTitleBarMenuBarFocusPrevious.focusPrevious),
  'TitleBar.getCommandIds': getCommandIds,
  'TitleBar.getCommands': getCommandIds,
  'TitleBar.getComponentDom': getComponentDom,
  'TitleBar.getComponentState': GetComponentState.getComponentState,
  'TitleBar.getKeyBindings': GetKeyBindings.getKeyBindings,
  'TitleBar.getMenuEntries2': wrapGetter(getMenuEntries2),
  'TitleBar.getMenuIds': GetMenuIds.getMenuIds,
  'TitleBar.handleButtonsClick': HandleButtonsClick.handleClick,
  'TitleBar.handleClick': wrapCommand(ViewletTitleBarMenuBarHandleClick.handleClick),
  'TitleBar.handleClickAt': wrapCommand(ViewletTitleBarMenuBarHandleClickAt.handleClickAt),
  'TitleBar.handleClickByName': wrapCommand(handleClickByName),
  'TitleBar.handleClickClose': wrapCommand(handleClickClose),
  'TitleBar.handleClickMinimize': wrapCommand(handleClickMinimize),
  'TitleBar.handleClickToggleMaximize': wrapCommand(handleClickToggleMaximize),
  'TitleBar.handleCommandCenterClick': wrapCommand(HandleCommandCenterClick.handleCommandCenterClick),
  'TitleBar.handleCommandCenterKeyDown': wrapCommand(HandleCommandCenterKeyDown.handleCommandCenterKeyDown),
  'TitleBar.handleContextMenu': wrapCommand(HandleContextMenu.handleContextMenu),
  'TitleBar.handleElectronMenuClick': wrapCommand(handleElectronMenuClick),
  'TitleBar.handleFocus': wrapCommand(ViewletTitleBarMenuBarHandleFocus.handleFocus),
  'TitleBar.handleFocusOut': wrapCommand(ViewletTitleBarMenuBarHandleFocusOut.handleFocusOut),
  'TitleBar.handleKeyArrowDown': wrapCommand(ViewletTitleBarMenuBarHandleKeyArrowDown.handleKeyArrowDown),
  'TitleBar.handleKeyArrowLeft': wrapCommand(ViewletTitleBarMenuBarHandleKeyArrowLeft.handleKeyArrowLeft),
  'TitleBar.handleKeyArrowRight': wrapCommand(ViewletTitleBarMenuBarHandleKeyArrowRight.handleKeyArrowRight),
  'TitleBar.handleKeyArrowUp': wrapCommand(ViewletTitleBarMenuBarHandleKeyArrowUp.handleKeyArrowUp),
  'TitleBar.handleKeyEnd': wrapCommand(ViewletTitleBarMenuBarHandleKeyEnd.handleKeyEnd),
  'TitleBar.handleKeyEnter': wrapCommand(ViewletTitleBarMenuBarHandleKeyEnter.handleKeyEnter),
  'TitleBar.handleKeyEscape': wrapCommand(ViewletTitleBarMenuBarHandleKeyEscape.handleKeyEscape),
  'TitleBar.handleKeyHome': wrapCommand(ViewletTitleBarMenuBarHandleKeyHome.handleKeyHome),
  'TitleBar.handleKeySpace': wrapCommand(ViewletTitleBarMenuBarHandleKeySpace.handleKeySpace),
  'TitleBar.handleMenuClick': wrapCommand(ViewletTitleBarMenuBarHandleMenuClick.handleMenuClick),
  'TitleBar.handleMenuItemClick': wrapCommand(handleMenuItemClick),
  'TitleBar.handleMenuItemHover': wrapCommand(handleMenuItemHover),
  'TitleBar.handleMenuMouseLeave': wrapCommand(ViewletTitleBarMenuBarHandleMenuMouseLeave.handleMenuMouseLeave),
  'TitleBar.handleMenuMouseOver': wrapCommand(ViewletTitleBarMenuBarHandleMenuMouseOver.handleMenuMouseOver),
  'TitleBar.handleMessagePort': handleDirectMessagePort,
  'TitleBar.handleMouseOut': wrapCommand(ViewletTitleBarMenuBarHandleMouseOut.handleMouseOut),
  'TitleBar.handleMouseOver': wrapCommand(ViewletTitleBarMenuBarHandleMouseOver.handleMouseOver),
  'TitleBar.handlePointerOut': wrapCommand(HandlePointerOut.handlePointerOut),
  'TitleBar.handlePointerOver': wrapCommand(HandlePointerOver.handlePointerOver),
  'TitleBar.handleTitleBarContextMenu': wrapCommand(HandleTitleBarContextMenu.handleTitleBarContextMenu),
  // Workspace actions await this callback while holding the ordinary command queue.
  'TitleBar.handleWorkspaceChange': wrapNotification(handleWorkspaceChange),
  'TitleBar.hideCommandCenter': wrapCommand(hideCommandCenter),
  'TitleBar.hideMenuBar': wrapCommand(hideMenuBar),
  'TitleBar.hydrateElectronApplicationMenu': wrapCommand(hydrate),
  'TitleBar.loadContent2': loadContent2Command,
  'TitleBar.render3': Render3.render3,
  'TitleBar.renderEventListeners': RenderEventListeners.renderEventListeners,
  'TitleBar.resize': wrapCommand(resize),
  'TitleBar.saveState': wrapGetter(SaveState.saveState),
  'TitleBar.setComponentState': SetComponentState.setComponentState,
  'TitleBar.setPlatform': wrapCommand(setPlatform),
  'TitleBar.setShowSideBarThings': SetShowSideBarThings.set,
  'TitleBar.setTitleTemplate': wrapCommand(setTitleTemplate),
  'TitleBar.setWidth': wrapCommand(setWidth),
  'TitleBar.setWindowFocused': SetWindowFocused.set,
  'TitleBar.showCommandCenter': wrapCommand(showCommandCenter),
  'TitleBar.showMenuBar': wrapCommand(showMenuBar),
  'TitleBar.sleep': sleep,
  'TitleBar.terminate': terminate,
  'TitleBar.toggleIndex': wrapCommand(ViewletTitleBarMenuBarToggleIndex.toggleIndex),
  'TitleBar.toggleMenu': wrapCommand(ViewletTitleBarMenuBarToggleMenu.toggleMenu),
  'TitleBar.wakeUp': wakeUp,
}

import type { ElectronMenuCommandMap } from '../ElectronMenu/ElectronMenu.ts'
import type { IMenu } from '../IMenu/IMenu.ts'
import type { TitleBarButton } from '../TitleBarButton/TitleBarButton.ts'
import type { TitleBarEntry } from '../TitleBarEntry/TitleBarEntry.ts'

export interface TitleBarMenuBarState {
  readonly applicationName: string
  readonly assetDir: string
  readonly buttons: readonly TitleBarButton[]
  readonly commandCenterEnabled: boolean
  readonly commandMap: Readonly<ElectronMenuCommandMap>
  readonly controlsOverlayEnabled: boolean
  readonly focused: boolean
  readonly focusedIndex: number
  readonly height: number
  readonly iconWidth: number
  readonly isMenuOpen: boolean
  readonly labelFontFamily: string
  readonly labelFontSize: number
  readonly labelFontWeight: number
  readonly labelLetterSpacing: number
  readonly labelPadding: number
  readonly layoutControlsEnabled: boolean
  readonly mainAreaUid?: number
  readonly maxMenuRecentEntries: number
  readonly menuRevision?: number
  readonly menus: readonly IMenu[]
  readonly menuUid?: number
  readonly menuWidgetInitialized?: boolean
  readonly platform: number
  readonly showSideBarThings?: boolean
  readonly title: string
  readonly titleBarButtons: readonly TitleBarButton[]
  readonly titleBarButtonsEnabled: boolean
  readonly titleBarButtonsWidth: number
  readonly titleBarEntries: readonly TitleBarEntry[]
  readonly titleBarHeight: number
  readonly titleBarIconEnabled: boolean
  readonly titleBarIconWidth: number
  readonly titleBarMenuBarEnabled: boolean
  readonly titleBarStyleCustom: boolean
  readonly titleBarTitleEnabled: boolean
  readonly titleTemplate: string
  readonly titleWidth: number
  readonly uid: number
  readonly viewportWidth: number
  readonly width: number
  // Window focus: an unfocused (blurred) window renders the dimmed inactive title bar.
  readonly windowFocused?: boolean
  readonly workspaceUri: string
  readonly x: number
  readonly y: number
}

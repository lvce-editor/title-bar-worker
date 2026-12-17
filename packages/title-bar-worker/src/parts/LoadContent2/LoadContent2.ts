import { PlatformType } from '@lvce-editor/constants'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as AddWidths from '../AddWidths/AddWidths.ts'
import { hydrate } from '../ElectronApplicationMenu/ElectronApplicationMenu.ts'
import { getTitle } from '../GetTitle/GetTitle.ts'
import { getTitleBarButtons } from '../GetTitleBarButtons/GetTitleBarButtons.ts'
import { getTitleBarMenuBarWidth } from '../GetTitleBarMenuBarWidth/GetTitleBarMenuBarWidth.ts'
import { getWorkspaceUri } from '../GetWorkspaceUri/GetWorkspaceUri.ts'
import { measureTitleWidth } from '../MeasureTitleWidth/MeasureTitleWidth.ts'
import * as MenuEntriesTitleBar from '../MenuEntriesTitleBar/MenuEntriesTitleBar.ts'

export const loadContent2 = async (state: TitleBarMenuBarState): Promise<TitleBarMenuBarState> => {
  const { controlsOverlayEnabled, labelFontFamily, labelFontSize, labelFontWeight, labelLetterSpacing, labelPadding, platform, titleBarStyleCustom } =
    state
  const workspaceUri = await getWorkspaceUri()
  const titleBarEntries = await MenuEntriesTitleBar.getMenuEntries(platform, workspaceUri)
  const buttons = getTitleBarButtons(platform, controlsOverlayEnabled, titleBarStyleCustom)
  const title = getTitle(workspaceUri, state.titleTemplate, state.applicationName)
  const [withWidths, titleWidth] = await Promise.all([
    AddWidths.addWidths(titleBarEntries, labelPadding, labelFontWeight, labelFontSize, labelFontFamily, labelLetterSpacing),
    measureTitleWidth(title, labelFontWeight, labelFontSize, labelFontFamily, labelLetterSpacing),
  ])
  const iconWidth = 30
  const width = getTitleBarMenuBarWidth(state.width, state.x, iconWidth, titleWidth)

  // TODO load preferences here

  if (!titleBarStyleCustom && platform === PlatformType.Electron) {
    return hydrate(state)
  }
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- loadContent2Command merges the loaded state into the latest registry state
    ...state,
    buttons,
    iconWidth,
    title,
    titleBarButtons: buttons,
    titleBarEntries: withWidths,
    titleWidth,
    width,
  }
}

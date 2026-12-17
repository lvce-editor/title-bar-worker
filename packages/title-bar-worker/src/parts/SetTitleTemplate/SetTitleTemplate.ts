import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { getTitle } from '../GetTitle/GetTitle.ts'
import { measureTitleWidth } from '../MeasureTitleWidth/MeasureTitleWidth.ts'

export const setTitleTemplate = async (state: TitleBarMenuBarState, titleTemplate: string): Promise<TitleBarMenuBarState> => {
  const {
    applicationName,
    labelFontFamily,
    labelFontSize,
    labelFontWeight,
    labelLetterSpacing,
    titleWidth: oldTitleWidth,
    width,
    workspaceUri,
  } = state
  const title = getTitle(workspaceUri, titleTemplate, applicationName)
  const titleWidth = await measureTitleWidth(title, labelFontWeight, labelFontSize, labelFontFamily, labelLetterSpacing)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- title bar commands run through wrapSerialCommand (TitleBarMenuBarStates.wrapCommand), so no other serial command updates this view's state while awaiting
    ...state,
    title,
    titleTemplate,
    titleWidth,
    // The title is centered, so half its width change becomes available to the menu.
    width: width + (oldTitleWidth - titleWidth) / 2,
  }
}

import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as TitleBarMenuBarStates from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

const applyComponentState = (currentState: TitleBarMenuBarState, value: unknown): TitleBarMenuBarState => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('Title Bar state must be an object')
  }
  const state = value as TitleBarMenuBarState
  const { uid } = state
  const { uid: currentUid } = currentState
  if (uid !== currentUid) {
    throw new Error(`Title Bar state uid must remain ${currentUid}`)
  }
  return state
}

export const setComponentState = TitleBarMenuBarStates.wrapCommand(applyComponentState)

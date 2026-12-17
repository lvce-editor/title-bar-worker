import type { StateTuple } from '@lvce-editor/viewlet-registry'
import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import type { TitleBarMenuBarState } from '../TitleBarMenuBarState/TitleBarMenuBarState.ts'

export const {
  clear,
  get,
  getCommandIds,
  registerCommands,
  set,
  wrapCommand: wrapNotification,
  wrapGetter,
  wrapSerialCommand: wrapCommand,
} = ViewletRegistry.create<TitleBarMenuBarState>()

// Entries are removed on dispose, so a lookup by uid can miss.
export const find = (uid: number): StateTuple<TitleBarMenuBarState> | undefined => get(uid)

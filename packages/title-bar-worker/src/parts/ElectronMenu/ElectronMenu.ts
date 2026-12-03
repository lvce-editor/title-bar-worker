import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'

export interface ElectronMenuItem {
  readonly label?: string
  readonly role?: string
  readonly submenu?: ElectronMenuItem[]
  readonly type?: string
}

export type SourceMenuEntry = Pick<MenuEntry, 'label'> & Partial<Pick<MenuEntry, 'args' | 'command' | 'flags' | 'id'>>

export type ElectronMenuMap = Readonly<Record<string | number, readonly SourceMenuEntry[]>>

export type ElectronMenuCommandMap = Record<string, Readonly<Pick<MenuEntry, 'args' | 'command'>>>

export interface ElectronMenuResult {
  readonly commandMap: ElectronMenuCommandMap
  readonly electronMenu: readonly ElectronMenuItem[]
}

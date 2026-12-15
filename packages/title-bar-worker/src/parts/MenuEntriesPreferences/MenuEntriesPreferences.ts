import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as I18NString from '../I18NString/I18NString.ts'
import * as MenuEntrySeparator from '../MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

// Only entries backed by an existing renderer command are listed here.
// Snippets, Tasks, Profiles, Settings Sync and Online Services have no command yet.
export const getMenuEntries = (): readonly MenuEntry[] => {
  return [
    {
      args: [true],
      command: 'Layout.openSettings',
      flags: MenuItemFlags.None,
      id: 'settings',
      label: I18NString.i18nString(UiStrings.Settings),
    },
    {
      args: ['Extensions', true],
      command: 'Layout.openSideBarViewlet',
      flags: MenuItemFlags.None,
      id: 'extensions',
      label: I18NString.i18nString(UiStrings.Extensions),
    },
    {
      command: 'Preferences.openKeyBindingsJson',
      flags: MenuItemFlags.None,
      id: 'keyboardShortcuts',
      label: I18NString.i18nString(UiStrings.KeyboardShortcuts),
    },
    MenuEntrySeparator.menuEntrySeparator,
    {
      command: 'QuickPick.showColorTheme',
      flags: MenuItemFlags.None,
      id: 'colorTheme',
      label: I18NString.i18nString(UiStrings.ColorTheme),
    },
  ]
}

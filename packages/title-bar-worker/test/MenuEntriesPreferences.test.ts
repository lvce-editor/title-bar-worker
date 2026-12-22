import { expect, test } from '@jest/globals'
import { getMenuEntries } from '../src/parts/MenuEntriesPreferences/MenuEntriesPreferences.ts'
import * as MenuEntrySeparator from '../src/parts/MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'

test('getMenuEntries - lists settings, extensions, keyboard shortcuts and color theme', () => {
  expect(getMenuEntries()).toStrictEqual([
    {
      args: [true],
      command: 'Layout.openSettings',
      flags: MenuItemFlags.None,
      id: 'settings',
      label: 'Settings',
    },
    {
      args: ['Extensions', true],
      command: 'Layout.openSideBarViewlet',
      flags: MenuItemFlags.None,
      id: 'extensions',
      label: 'Extensions',
    },
    {
      command: 'Preferences.openKeyBindingsJson',
      flags: MenuItemFlags.None,
      id: 'keyboardShortcuts',
      label: 'Keyboard Shortcuts',
    },
    MenuEntrySeparator.menuEntrySeparator,
    {
      command: 'QuickPick.showColorTheme',
      flags: MenuItemFlags.None,
      id: 'colorTheme',
      label: 'Color Theme',
    },
  ])
})

test('getMenuEntries - every command is a non-empty string and no entry is a submenu', () => {
  for (const entry of getMenuEntries()) {
    if (entry.flags === MenuItemFlags.Separator) {
      continue
    }
    expect(entry.command).toBeTruthy()
    expect(entry.flags).not.toBe(MenuItemFlags.SubMenu)
  }
})

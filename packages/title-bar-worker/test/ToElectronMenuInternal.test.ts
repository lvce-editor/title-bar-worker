import { expect, test } from '@jest/globals'
import type { ElectronMenuCommandMap, ElectronMenuItem, ElectronMenuMap } from '../src/parts/ElectronMenu/ElectronMenu.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'
import * as ToElectronMenuInternal from '../src/parts/ToElectronMenuInternal/ToElectronMenuInternal.ts'

test('should handle simple menu items with commands', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        args: [],
        command: 'file.open',
        id: 2,
        label: 'File',
      },
      {
        args: [],
        command: 'edit.cut',
        id: 3,
        label: 'Edit',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['File']).toStrictEqual({
    args: [],
    command: 'file.open',
  })
  expect(commandMap['Edit']).toStrictEqual({
    args: [],
    command: 'edit.cut',
  })
  expect(electronMenu).toHaveLength(2)
})

test('should handle menu items without commands', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        id: 2,
        label: 'File',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['File']).toBeUndefined()
  expect(electronMenu).toHaveLength(1)
})

test('should handle submenu items recursively', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        flags: MenuItemFlags.SubMenu,
        id: 2,
        label: 'File',
      },
    ],
    2: [
      {
        args: [],
        command: 'file.new',
        id: 3,
        label: 'New',
      },
      {
        args: [],
        command: 'file.open',
        id: 4,
        label: 'Open',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['New']).toStrictEqual({
    args: [],
    command: 'file.new',
  })
  expect(commandMap['Open']).toStrictEqual({
    args: [],
    command: 'file.open',
  })
  expect(electronMenu).toHaveLength(1)
})

test('should handle nested submenus', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        flags: MenuItemFlags.SubMenu,
        id: 2,
        label: 'File',
      },
    ],
    2: [
      {
        flags: MenuItemFlags.SubMenu,
        id: 3,
        label: 'Recent',
      },
    ],
    3: [
      {
        args: ['file.txt'],
        command: 'file.openRecent',
        id: 4,
        label: 'file.txt',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['file.txt']).toStrictEqual({
    args: ['file.txt'],
    command: 'file.openRecent',
  })
  expect(electronMenu).toHaveLength(1)
})

test('should handle mixed menu items and submenus', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        args: [],
        command: 'file.new',
        id: 2,
        label: 'New',
      },
      {
        flags: MenuItemFlags.SubMenu,
        id: 3,
        label: 'Edit',
      },
      {
        args: [],
        command: 'app.exit',
        id: 4,
        label: 'Exit',
      },
    ],
    3: [
      {
        args: [],
        command: 'edit.copy',
        id: 5,
        label: 'Copy',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['New']).toStrictEqual({
    args: [],
    command: 'file.new',
  })
  expect(commandMap['Copy']).toStrictEqual({
    args: [],
    command: 'edit.copy',
  })
  expect(commandMap['Exit']).toStrictEqual({
    args: [],
    command: 'app.exit',
  })
  expect(electronMenu).toHaveLength(3)
})

test('should return commandMap and electronMenu', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        args: [],
        command: 'file.new',
        id: 2,
        label: 'File',
      },
    ],
  }

  const result = ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(result).toStrictEqual({
    commandMap: expect.any(Object),
    electronMenu: expect.any(Array),
  })
  expect(result.commandMap).toBe(commandMap)
  expect(result.electronMenu).toBe(electronMenu)
})

test('should handle menu items with multiple arguments', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        args: ['dir', 'recursive', true],
        command: 'file.open',
        id: 2,
        label: 'Open File',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(commandMap['Open File']).toStrictEqual({
    args: ['dir', 'recursive', true],
    command: 'file.open',
  })
})

test('should handle empty menu', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [],
  }

  const result = ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(result.commandMap).toStrictEqual(commandMap)
  expect(result.electronMenu).toHaveLength(0)
})

test('should handle menu with submenu that has no entries', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        flags: MenuItemFlags.SubMenu,
        id: 2,
        label: 'File',
      },
    ],
    2: [],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(electronMenu).toHaveLength(1)
})

test('should push menu items to electronMenu array', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        id: 2,
        label: 'Item 1',
      },
      {
        id: 3,
        label: 'Item 2',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(electronMenu).toHaveLength(2)
  expect(electronMenu[0]).toStrictEqual(expect.objectContaining({ label: 'Item 1' }))
  expect(electronMenu[1]).toStrictEqual(expect.objectContaining({ label: 'Item 2' }))
})

test('should handle various menu item flags', () => {
  const commandMap: ElectronMenuCommandMap = Object.create(null)
  const electronMenu: ElectronMenuItem[] = []
  const map: ElectronMenuMap = {
    1: [
      {
        flags: MenuItemFlags.Separator,
        id: 2,
        label: 'Separator',
      },
      {
        flags: MenuItemFlags.None,
        id: 3,
        label: 'Normal',
      },
      {
        flags: MenuItemFlags.Checked,
        id: 4,
        label: 'Checked',
      },
      {
        flags: MenuItemFlags.Disabled,
        id: 5,
        label: 'Disabled',
      },
    ],
  }

  ToElectronMenuInternal.toElectronMenuInternal(commandMap, map, 1, electronMenu)

  expect(electronMenu).toHaveLength(4)
})

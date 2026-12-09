import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as MenuEntryId from '../src/parts/MenuEntryId/MenuEntryId.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'
import * as ViewletTitleBarMenuBarHandleKeyArrowLeft from '../src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarHandleKeyArrowLeft.ts'

test('handleKeyArrowLeft - close sub menu', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 0,
    isMenuOpen: true,
    menus: [
      {
        focusedIndex: 1,
        items: [
          {
            command: 'File.new',
            flags: MenuItemFlags.None,
            label: 'New File',
          },
          {
            command: '',
            flags: MenuItemFlags.SubMenu,
            id: MenuEntryId.OpenRecent,
            label: 'Open Recent',
          },
        ],
        level: 0,
        x: 0,
        y: 0,
      },
      {
        focusedIndex: -1,
        items: [
          {
            command: 'File.openRecent',
            flags: MenuItemFlags.None,
            label: 'file-1.txt',
          },
          {
            command: 'File.openRecent',
            flags: MenuItemFlags.None,
            label: 'file-2.txt',
          },
        ],
        level: 1,
        x: 150,
        y: 25,
      },
    ],
    titleBarEntries: [
      {
        flags: 0,
        key: 0,

        label: 'File',
        width: 30,
      },
      {
        flags: 0,
        key: 1,

        label: 'Edit',
        width: 30,
      },
      {
        flags: 0,
        key: 2,

        label: 'Selection',
        width: 30,
      },
    ],
  }
  const result = await ViewletTitleBarMenuBarHandleKeyArrowLeft.handleKeyArrowLeft(state)
  expect(result).toMatchObject({
    menus: [
      {
        focusedIndex: 1,
        items: [
          {
            command: 'File.new',
            flags: MenuItemFlags.None,
            label: 'New File',
          },
          {
            command: '',
            flags: MenuItemFlags.SubMenu,
            id: MenuEntryId.OpenRecent,
            label: 'Open Recent',
          },
        ],
        level: 0,
        x: 0,
        y: 0,
      },
    ],
  })
})

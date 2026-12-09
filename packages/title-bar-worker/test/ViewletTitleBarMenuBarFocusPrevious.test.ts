import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ViewletTitleBarMenuBarFocusPrevious from '../src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarFocusPrevious.ts'

test('focusPrevious', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 1,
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
  const result = await ViewletTitleBarMenuBarFocusPrevious.focusPrevious(state)
  expect(result).toMatchObject({
    focusedIndex: 0,
  })
})

test('focusPrevious - at start', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 0,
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
  const result = await ViewletTitleBarMenuBarFocusPrevious.focusPrevious(state)
  expect(result).toMatchObject({
    focusedIndex: 2,
  })
})

import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ViewletTitleBarMenuBarFocusLast from '../src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarFocusLast.ts'

test('focusLast - at end', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 2,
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
  const result = await ViewletTitleBarMenuBarFocusLast.focusLast(state)
  expect(result).toMatchObject({
    focusedIndex: 2,
  })
})

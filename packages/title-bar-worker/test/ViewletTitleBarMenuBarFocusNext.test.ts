import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ViewletTitleBarMenuBarFocusNext from '../src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarFocusNext.ts'

test.each([
  { name: 'focusNext', value: 0, value2: 1 },
  { name: 'focusNext - with disabled items', value: 0, value2: 1 },
  { name: 'focusNext - at end', value: 2, value2: 0 },
] as const)('$name', async ({ value, value2 }) => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: value,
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
  const result = await ViewletTitleBarMenuBarFocusNext.focusNext(state)
  expect(result).toMatchObject({
    focusedIndex: value2,
  })
})

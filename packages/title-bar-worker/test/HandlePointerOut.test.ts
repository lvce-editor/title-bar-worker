import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandlePointerOut from '../src/parts/HandlePointerOut/HandlePointerOut.ts'

test('handlePointerOut - does not change state when no menu entry is focused', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    iconWidth: 30,
    titleBarEntries: [
      { label: '', width: 100 },
      { label: '', width: 80 },
    ],
    x: 0,
  }
  const result = await HandlePointerOut.handlePointerOut(state, 0, 0)
  expect(result).toBe(state)
})

test('handlePointerOut - keeps an open menu focused after pointer leaves menu area', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 1,
    iconWidth: 30,
    isMenuOpen: true,
    titleBarEntries: [
      { label: '', width: 100 },
      { label: '', width: 80 },
    ],
    x: 0,
  }
  const result = await HandlePointerOut.handlePointerOut(state, 1000, 1000)
  expect(result).toBe(state)
})

test.each([
  { clientX: 1000, clientY: 1000, focusedIndex: 1, name: 'outside the menu' },
  { clientX: 50, clientY: 15, focusedIndex: 1, name: 'over the first entry' },
  { clientX: 120, clientY: 15, focusedIndex: 1, name: 'over the second entry' },
  { clientX: 30, clientY: 15, focusedIndex: 0, name: 'at the start of the first entry' },
  { clientX: 130, clientY: 15, focusedIndex: 0, name: 'at the boundary between entries' },
])('handlePointerOut - clears focus with a closed menu and pointer $name', async ({ clientX, clientY, focusedIndex }) => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex,
    iconWidth: 30,
    isMenuOpen: false,
    titleBarEntries: [
      { label: '', width: 100 },
      { label: '', width: 80 },
    ],
    x: 0,
  }
  const result = await HandlePointerOut.handlePointerOut(state, clientX, clientY)
  expect(result.focusedIndex).toBe(-1)
  expect(result).not.toBe(state)
})

test('handlePointerOut - should return state unchanged when menu is open and pointer is over entry', () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 0,
    iconWidth: 30,
    isMenuOpen: true,
    titleBarEntries: [
      { label: '', width: 100 },
      { label: '', width: 80 },
    ],
    x: 0,
  }
  const result = HandlePointerOut.handlePointerOut(state, 50, 15)
  expect(result).toBe(state)
})

test('handlePointerOut - should work with empty titleBarEntries', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    iconWidth: 30,
    titleBarEntries: [],
    x: 0,
  }
  const result = await HandlePointerOut.handlePointerOut(state, 50, 15)
  expect(result).toBe(state)
})

test('handlePointerOut - should calculate menu offset correctly with non-zero x', async () => {
  const state: TitleBarMenuBarState = {
    ...createDefaultState(),
    focusedIndex: 0,
    iconWidth: 30,
    isMenuOpen: false,
    titleBarEntries: [{ label: '', width: 100 }],
    x: 100,
  }
  const result = await HandlePointerOut.handlePointerOut(state, 150, 15)
  expect(result.focusedIndex).toBe(-1)
  expect(result).not.toBe(state)
})

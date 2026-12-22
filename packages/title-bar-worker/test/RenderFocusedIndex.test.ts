import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as RenderFocusedIndex from '../src/parts/RenderFocusedIndex/RenderFocusedIndex.ts'

test('renderFocusedIndex - when focusedIndex is -1', () => {
  const oldState = createDefaultState()
  const newState = { ...createDefaultState(), focusedIndex: -1 }

  const result = RenderFocusedIndex.renderFocusedIndex(oldState, newState)

  expect(result).toStrictEqual([])
})

test.each([
  { name: 'renderFocusedIndex - when focusedIndex is 0', value: 0, value2: 41, value3: 41 },
  { name: 'renderFocusedIndex - when focusedIndex is 1', value: 1, value2: 42, value3: 42 },
  { name: 'renderFocusedIndex - when focusedIndex is 2', value: 2, value2: 43, value3: 43 },
] as const)('$name', ({ value, value2, value3 }) => {
  const oldState = createDefaultState()
  const newState = { ...createDefaultState(), focusedIndex: value, uid: value2 }

  const result = RenderFocusedIndex.renderFocusedIndex(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.focusSelector', value3, '.TitleBarMenuBar'])
})

test('renderFocusedIndex - when oldState focusedIndex changes from -1 to 0', () => {
  const oldState = { ...createDefaultState(), focusedIndex: -1 }
  const newState = { ...createDefaultState(), focusedIndex: 0, uid: 44 }

  const result = RenderFocusedIndex.renderFocusedIndex(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.focusSelector', 44, '.TitleBarMenuBar'])
})

test('renderFocusedIndex - when oldState focusedIndex changes from 0 to 1', () => {
  const oldState = { ...createDefaultState(), focusedIndex: 0 }
  const newState = { ...createDefaultState(), focusedIndex: 1, uid: 45 }

  const result = RenderFocusedIndex.renderFocusedIndex(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.focusSelector', 45, '.TitleBarMenuBar'])
})

test('renderFocusedIndex - when oldState focusedIndex changes from 1 to -1', () => {
  const oldState = { ...createDefaultState(), focusedIndex: 1 }
  const newState = { ...createDefaultState(), focusedIndex: -1 }

  const result = RenderFocusedIndex.renderFocusedIndex(oldState, newState)

  expect(result).toStrictEqual([])
})

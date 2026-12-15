import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { setWindowFocused } from '../src/parts/SetWindowFocused/SetWindowFocused.ts'

test('setWindowFocused - blurring the window marks the state as unfocused', () => {
  const state = createDefaultState()

  const result = setWindowFocused(state, false)

  expect(result.windowFocused).toBe(false)
  expect(result).not.toBe(state)
})

test('setWindowFocused - returns the same state when focus is unchanged', () => {
  const state = createDefaultState()

  expect(setWindowFocused(state, true)).toBe(state)
})

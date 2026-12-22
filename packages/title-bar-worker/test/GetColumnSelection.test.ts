import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { getColumnSelection, isColumnSelectionEnabled } from '../src/parts/GetColumnSelection/GetColumnSelection.ts'

test('isColumnSelectionEnabled accepts boolean and string true values', () => {
  expect(isColumnSelectionEnabled(true)).toBe(true)
  expect(isColumnSelectionEnabled('true')).toBe(true)
  expect(isColumnSelectionEnabled(false)).toBe(false)
  expect(isColumnSelectionEnabled('false')).toBe(false)
  expect(isColumnSelectionEnabled(undefined)).toBe(false)
})

test('getColumnSelection reads the editor.columnSelection preference', async () => {
  using mockRpc = RendererWorker.registerMockRpc({ 'Preferences.get': () => true })

  expect(await getColumnSelection()).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'editor.columnSelection']])
})

test('getColumnSelection falls back to disabled when the preference cannot be read', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': () => {
      throw new Error('preferences unavailable')
    },
  })

  expect(await getColumnSelection()).toBe(false)
})

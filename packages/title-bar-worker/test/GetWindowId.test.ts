import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as GetWindowId from '../src/parts/GetWindowId/GetWindowId.ts'

test.each([
  { expected: 1, name: 'getWindowId - returns window id', value: 1 },
  { expected: 42, name: 'getWindowId - returns different window id', value: 42 },
  { expected: 0, name: 'getWindowId - returns zero', value: 0 },
] as const)('$name', async ({ expected, value }) => {
  using mockRpc = RendererWorker.registerMockRpc({
    'GetWindowId.getWindowId'() {
      return value
    },
  })

  const result = await GetWindowId.getWindowId()
  expect(result).toBe(expected)
  expect(mockRpc.invocations).toStrictEqual([['GetWindowId.getWindowId']])
})

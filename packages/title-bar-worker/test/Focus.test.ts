import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Focus from '../src/parts/Focus/Focus.ts'

test.each([
  { name: 'setFocus - should call ParentRpc.invoke with correct parameters', value: 42, value2: 42 },
  { name: 'setFocus - should handle different focus keys', value: 123, value2: 123 },
  { name: 'setFocus - should handle zero focus key', value: 0, value2: 0 },
] as const)('$name', async ({ value, value2 }) => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Focus.setFocus'() {},
  })

  await Focus.setFocus(value)

  expect(mockRpc.invocations).toStrictEqual([['Focus.setFocus', value2]])
})

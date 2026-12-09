import { expect, test } from '@jest/globals'
import { TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import { measureTitleWidth } from '../src/parts/MeasureTitleWidth/MeasureTitleWidth.ts'

test('measureTitleWidth returns the measured title width', async () => {
  using _mockRpc = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': () => [42],
  })
  await expect(measureTitleWidth('Title', 400, 13, 'sans-serif', 0)).resolves.toBe(42)
})

test('measureTitleWidth falls back to zero without a measurement', async () => {
  using _mockRpc = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': () => [],
  })
  await expect(measureTitleWidth('Title', 400, 13, 'sans-serif', 0)).resolves.toBe(0)
})

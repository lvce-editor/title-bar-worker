import { expect, test } from '@jest/globals'
import * as ViewletTitleBarMenuBarGetTitleBarIndexFromPosition from '../src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarGetTitleBarIndexFromPosition.ts'

test.each([
  { expectedIndex: 0, x: 20 },
  { expectedIndex: 1, x: 50 },
  { expectedIndex: -1, x: 100 },
])('getTitleBarIndexFromPosition - finds $expectedIndex at x=$x', ({ expectedIndex, x }) => {
  const titleBarEntries = [{ width: 40 }, { width: 40 }]
  expect(ViewletTitleBarMenuBarGetTitleBarIndexFromPosition.getTitleBarIndexFromPosition(titleBarEntries, x, 10)).toBe(expectedIndex)
})

test('getTitleBarIndexFromPosition - empty entries', () => {
  expect(ViewletTitleBarMenuBarGetTitleBarIndexFromPosition.getTitleBarIndexFromPosition([], 50, 10)).toBe(-1)
})

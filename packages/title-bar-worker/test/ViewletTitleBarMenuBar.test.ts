import { expect, test } from '@jest/globals'
import * as ViewletTitleBarMenuBar from '../src/parts/TitleBarMenuBar/TitleBarMenuBar.ts'

test('create', () => {
  const state = ViewletTitleBarMenuBar.create(1, '', 0, 0, 800, 30)
  expect(state.uid).toBe(1)
})

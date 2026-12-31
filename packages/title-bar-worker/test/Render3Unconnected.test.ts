import { beforeEach, expect, test } from '@jest/globals'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as Render3 from '../src/parts/Render3/Render3.ts'
import * as TitleBarMenuBarStates from '../src/parts/TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

// This file never connects a renderer process, so renders return their commands to the caller.
beforeEach(() => {
  TitleBarMenuBarStates.clear()
})

const createTitleBar = (uid: number): void => {
  const state = { ...CreateDefaultState.createDefaultState(), titleBarTitleEnabled: true, uid, windowFocused: true }
  TitleBarMenuBarStates.set(uid, state, state)
}

test('without a renderer connection the patch is returned to the caller', async () => {
  const uid = 14
  createTitleBar(uid)
  const first = await Render3.render3(uid, [DiffType.RenderEntries])
  expect(first.map((command) => command[0])).toStrictEqual(['Viewlet.setDom2'])
  {
    const { newState } = TitleBarMenuBarStates.get(uid)
    const blurred = { ...newState, windowFocused: false }
    TitleBarMenuBarStates.set(uid, blurred, blurred)
  }
  const second = await Render3.render3(uid, [DiffType.RenderEntries])
  expect(second.map((command) => command[0])).toStrictEqual(['Viewlet.setPatches'])
})

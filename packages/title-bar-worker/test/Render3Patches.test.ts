import { beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import * as Create3 from '../src/parts/Create3/Create3.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as Render3 from '../src/parts/Render3/Render3.ts'
import * as TitleBarMenuBarStates from '../src/parts/TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

beforeEach(() => {
  TitleBarMenuBarStates.clear()
})

const createTitleBar = (uid: number): void => {
  const state = { ...CreateDefaultState.createDefaultState(), titleBarTitleEnabled: true, uid, windowFocused: true }
  TitleBarMenuBarStates.set(uid, state, state)
}

const blurWindow = (uid: number): void => {
  const { newState } = TitleBarMenuBarStates.get(uid)
  const blurred = { ...newState, windowFocused: false }
  TitleBarMenuBarStates.set(uid, blurred, blurred)
}

test('title bar sends the complete dom once, then patches only when the dom changes', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 11
  createTitleBar(uid)

  await Render3.render3(uid, [DiffType.RenderEntries])
  expect(queueCommands).toHaveBeenCalledTimes(1)
  const firstCommands = queueCommands.mock.calls[0][1] as readonly (readonly unknown[])[]
  expect(firstCommands.map((command) => command[0])).toContain('Viewlet.setDom2')

  blurWindow(uid)
  await Render3.render3(uid, [DiffType.RenderEntries])
  expect(queueCommands).toHaveBeenCalledTimes(2)
  const patchCommands = queueCommands.mock.calls[1][1] as readonly (readonly unknown[])[]
  expect(patchCommands.map((command) => command[0])).toStrictEqual(['Viewlet.setPatches'])
  expect(patchCommands[0][1]).toBe(uid)
})

test('unchanged title bar dom sends no queueCommands batch', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 12
  createTitleBar(uid)
  await Render3.render3(uid, [DiffType.RenderEntries])
  expect(queueCommands).toHaveBeenCalledTimes(1)

  expect(await Render3.render3(uid, [DiffType.RenderEntries])).toStrictEqual([])
  expect(queueCommands).toHaveBeenCalledTimes(1)
})

test('a recreated title bar sends the complete dom again', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 13
  createTitleBar(uid)
  await Render3.render3(uid, [DiffType.RenderEntries])
  TitleBarMenuBarStates.clear()

  Create3.create3(uid, '', 0, 0, 800, 30, 0, false, true, '')
  await Render3.render3(uid, [DiffType.RenderEntries])
  const commands = queueCommands.mock.calls[1][1] as readonly (readonly unknown[])[]
  expect(commands.map((command) => command[0])).toContain('Viewlet.setDom2')
})

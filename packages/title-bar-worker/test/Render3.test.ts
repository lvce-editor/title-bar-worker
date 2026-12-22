import { beforeEach, expect, jest, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as Create3 from '../src/parts/Create3/Create3.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as Diff3 from '../src/parts/Diff3/Diff3.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'
import * as Render3 from '../src/parts/Render3/Render3.ts'
import * as TitleBarMenuBarStates from '../src/parts/TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

beforeEach(() => {
  TitleBarMenuBarStates.clear()
})

test('render3 - should return empty array when diffResult is empty', async () => {
  const uid = 1
  const state: TitleBarMenuBarState = CreateDefaultState.createDefaultState()
  TitleBarMenuBarStates.set(uid, state, state)
  const diffResult: number[] = []

  const result = await Render3.render3(uid, diffResult)
  expect(result).toStrictEqual([])
})

test('render3 - should return commands when diffResult has items', async () => {
  const uid = 2
  const oldState: TitleBarMenuBarState = CreateDefaultState.createDefaultState()
  const newState: TitleBarMenuBarState = { ...CreateDefaultState.createDefaultState(), focusedIndex: 1 }
  TitleBarMenuBarStates.set(uid, oldState, newState)
  const diffResult = [DiffType.RenderEntries, DiffType.RenderFocusedIndex]

  const result = await Render3.render3(uid, diffResult)
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('render3 - should update state after rendering', async () => {
  const uid = 3
  const oldState = CreateDefaultState.createDefaultState()
  const newState = { ...CreateDefaultState.createDefaultState(), focusedIndex: 2 }
  TitleBarMenuBarStates.set(uid, oldState, newState)
  const diffResult = [DiffType.RenderMenus]

  const result = await Render3.render3(uid, diffResult)
  expect(Array.isArray(result)).toBe(true)

  // Verify that the state was updated (oldState should now equal newState)
  const { newState: updatedNewState, oldState: updatedOldState } = TitleBarMenuBarStates.get(uid)
  expect(updatedOldState).toBe(updatedNewState)
})

test('render3 omits focus commands when no item is focused', async () => {
  const uid = 7
  const state = CreateDefaultState.createDefaultState()
  TitleBarMenuBarStates.set(uid, state, state)
  expect(await Render3.render3(uid, [DiffType.RenderFocusedIndex])).toStrictEqual([])
})

test('render3 queues renderer commands and returns a lightweight commit marker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 4
  const state = { ...CreateDefaultState.createDefaultState(), uid }
  TitleBarMenuBarStates.set(uid, state, state)

  const result = await Render3.render3(uid, [DiffType.RenderEntries])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.arrayContaining([expect.arrayContaining(['Viewlet.setDom2', uid])]), false)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 17]])
})

test('render3 returns no commands when the renderer process applied the update directly', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 8
  const state = { ...CreateDefaultState.createDefaultState(), menuWidgetInitialized: true, uid }
  TitleBarMenuBarStates.set(uid, state, state)

  const result = await Render3.render3(uid, [DiffType.RenderEntries])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.arrayContaining([expect.arrayContaining(['Viewlet.setDom2', uid])]), true)
  expect(result).toStrictEqual([])
})

test('render3 returns a commit marker when the title bar is not mounted yet', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 19)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 9
  const state = { ...CreateDefaultState.createDefaultState(), menuWidgetInitialized: true, uid }
  TitleBarMenuBarStates.set(uid, state, state)

  const result = await Render3.render3(uid, [DiffType.RenderEntries])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array), true)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 19]])
})

test('render3 leaves focus context management with the renderer worker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 23)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 5
  const state = { ...CreateDefaultState.createDefaultState(), uid }
  TitleBarMenuBarStates.set(uid, state, state)

  const result = await Render3.render3(uid, [DiffType.RenderFocusContext])

  expect(queueCommands).not.toHaveBeenCalled()
  expect(result).toStrictEqual([['Viewlet.setFocusContext', uid, WhenExpression.FocusTitleBarMenuBar]])
})

test('render3 leaves focus commands visible to layout so they run after widget reconciliation', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 29)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 6
  const oldState = { ...CreateDefaultState.createDefaultState(), uid }
  const newState = { ...oldState, focusedIndex: 1 }
  TitleBarMenuBarStates.set(uid, oldState, newState)

  const result = await Render3.render3(uid, [DiffType.RenderFocusedIndex])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.not.arrayContaining([['Viewlet.focusSelector', uid, '.TitleBarMenuBar']]), false)
  expect(result).toStrictEqual([
    ['Viewlet.focusSelector', uid, '.TitleBarMenuBar'],
    ['Viewlet.commitPending', uid, 29],
  ])
})

test('render3 includes changes made after the renderer requested its diff', async () => {
  const uid = 983
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 31)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const oldState = { ...CreateDefaultState.createDefaultState(), uid }
  const currentState = { ...oldState, focusedIndex: 1 }
  TitleBarMenuBarStates.set(uid, oldState, currentState)
  const commands = await Render3.render3(uid, [])
  expect(commands).toContainEqual(['Viewlet.focusSelector', uid, '.TitleBarMenuBar'])
  expect(queueCommands).toHaveBeenCalledWith(uid, expect.not.arrayContaining([['Viewlet.focusSelector', uid, '.TitleBarMenuBar']]), false)
})

const getDeclarations = (commands: readonly (readonly unknown[])[]): readonly (readonly unknown[])[] =>
  commands.filter((command) => command[0] === 'Viewlet.setWidgets')

test('menu declarations stay visible to layout and advance the revision across close and reopen', async () => {
  const uid = 987
  const initial = { ...CreateDefaultState.createDefaultState(uid), menuRevision: 20, menuUid: 988 }
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 41)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const menu = { focusedIndex: 0, items: [{ command: '', flags: MenuItemFlags.None, label: 'About' }], level: 0, x: 0, y: 30 }
  TitleBarMenuBarStates.set(uid, initial, initial)
  expect(await Render3.render3(uid, [DiffType.RenderMenus])).toStrictEqual([['Viewlet.setWidgets', uid, 21, []]])
  const { newState: closed } = TitleBarMenuBarStates.get(uid)
  TitleBarMenuBarStates.set(uid, closed, { ...closed, menus: [menu] })
  expect(getDeclarations(await Render3.render3(uid, [DiffType.RenderMenus]))).toStrictEqual([['Viewlet.setWidgets', uid, 22, [988]]])
  const { newState: opened } = TitleBarMenuBarStates.get(uid)
  TitleBarMenuBarStates.set(uid, opened, { ...opened, menus: [{ ...menu }] })
  expect(getDeclarations(await Render3.render3(uid, [DiffType.RenderMenus]))).toStrictEqual([])
  const { newState: updated } = TitleBarMenuBarStates.get(uid)
  TitleBarMenuBarStates.set(uid, updated, { ...updated, menus: [] })
  expect(await Render3.render3(uid, [DiffType.RenderMenus])).toStrictEqual([['Viewlet.setWidgets', uid, 24, []]])
})

test('opening a menu creates its root with the layout declaration instead of in the queued batch', async () => {
  const uid = 995
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 53)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const closed = { ...CreateDefaultState.createDefaultState(uid), menuRevision: 30, menus: [], menuUid: 996 }
  const menu = { focusedIndex: 0, items: [{ command: '', flags: MenuItemFlags.None, label: 'About' }], level: 0, x: 0, y: 30 }
  TitleBarMenuBarStates.set(uid, closed, { ...closed, isMenuOpen: true, menus: [menu] })

  const result = await Render3.render3(uid, [DiffType.RenderMenus])

  // A blocked commit must not leave the layout reference without its root.
  const createRootIndex = result.findIndex((command) => command[0] === 'Viewlet.createFunctionalRoot')
  expect(result[createRootIndex]).toStrictEqual(['Viewlet.createFunctionalRoot', 'TitleBarMenu', 996, true, undefined, uid])
  expect(createRootIndex).toBeLessThan(result.findIndex((command) => command[0] === 'Viewlet.setWidgets'))
  expect(result).toContainEqual(['Viewlet.setWidgets', uid, 31, [996]])
  const commitIndex = result.findIndex((command) => command[0] === 'Viewlet.commitPending')
  expect(commitIndex).toBeLessThan(result.findIndex((command) => command[0] === 'Viewlet.focusSelector'))
  expect(result).toContainEqual(['Viewlet.commitPending', uid, 53])
  const queued = queueCommands.mock.calls[0][1] as readonly (readonly unknown[])[]
  expect(queued.map((command) => command[0])).not.toContain('Viewlet.createFunctionalRoot')
  expect(queued).toContainEqual(expect.arrayContaining(['Viewlet.setDom2', 996]))
})

test('menu focus runs after the commit that renders the menu content', async () => {
  const uid = 997
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 59)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const menu = { focusedIndex: 0, items: [{ command: '', flags: MenuItemFlags.None, label: 'About' }], level: 0, x: 0, y: 30 }
  const open = { ...CreateDefaultState.createDefaultState(uid), menuRevision: 40, menus: [menu], menuUid: 998, menuWidgetInitialized: true }
  TitleBarMenuBarStates.set(uid, open, { ...open, menus: [{ ...menu, focusedIndex: 0 }] })

  const result = await Render3.render3(uid, [DiffType.RenderMenus])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array), false)
  expect(result).toStrictEqual([
    ['Viewlet.commitPending', uid, 59],
    ['Viewlet.focusSelector', 998, '#Menu-0 > :nth-child(1)'],
  ])
})

test('recreating a title bar declares no menus to remove a root left by worker reload', async () => {
  const uid = 989
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 43)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  Create3.create3(uid, '', 0, 0, 800, 30, 1, false, true, '', 990, 100)
  expect(await Render3.render3(uid, [])).toStrictEqual([['Viewlet.setWidgets', uid, 101, []]])
  expect(queueCommands).not.toHaveBeenCalled()
  expect(Diff3.diff3(uid)).toStrictEqual([])
})

test('render3 skips queueing and committing when there are no renderer process commands', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 47)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 991
  const state = { ...CreateDefaultState.createDefaultState(), uid }
  TitleBarMenuBarStates.set(uid, state, state)

  expect(await Render3.render3(uid, [])).toStrictEqual([])
  expect(queueCommands).not.toHaveBeenCalled()
})

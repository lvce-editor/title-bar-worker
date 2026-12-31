import { expect, test } from '@jest/globals'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as GetTitleBarVirtualDom from '../src/parts/GetTitleBarVirtualDom/GetTitleBarVirtualDom.ts'
import * as RenderTitleBar from '../src/parts/RenderTitleBar/RenderTitleBar.ts'

const createState = (overrides: Partial<TitleBarMenuBarState> = {}): TitleBarMenuBarState => ({
  ...CreateDefaultState.createDefaultState(),
  titleBarTitleEnabled: true,
  uid: 42,
  ...overrides,
})

// Models the renderer: the dom it holds after applying a command.
const rendererDomAfter = (state: TitleBarMenuBarState): TitleBarMenuBarState => ({
  ...state,
  renderedTitleBarDom: GetTitleBarVirtualDom.getTitleBarVirtualDom(state),
})

test('first render sends the complete dom', () => {
  const state = createState({ title: 'one' })
  const result = RenderTitleBar.renderTitleBar(state, state)
  expect(result).toStrictEqual(['Viewlet.setDom2', 42, GetTitleBarVirtualDom.getTitleBarVirtualDom(state)])
})

test('a recreated state without a rendered dom sends the complete dom again', () => {
  const previous = rendererDomAfter(createState({ title: 'one' }))
  const recreated = createState({ title: 'two' })
  expect(RenderTitleBar.renderTitleBar(recreated, recreated)[0]).toBe('Viewlet.setDom2')
  expect(RenderTitleBar.renderTitleBar(previous, { ...previous, windowFocused: false })[0]).toBe('Viewlet.setPatches')
})

test('unchanged dom sends nothing', () => {
  const rendered = rendererDomAfter(createState({ title: 'one' }))
  expect(RenderTitleBar.renderTitleBar(rendered, { ...rendered })).toStrictEqual([])
})

test('changed dom sends patches against the dom last sent', () => {
  const rendered = rendererDomAfter(createState({ title: 'one', windowFocused: true }))
  const next = { ...rendered, windowFocused: false }
  const result = RenderTitleBar.renderTitleBar(rendered, next)
  expect(result[0]).toBe('Viewlet.setPatches')
  expect(result[1]).toBe(42)
  expect(Array.isArray(result[2])).toBe(true)
  expect((result[2] as unknown[]).length).toBeGreaterThan(0)
})

test('a state change with the same dom sends nothing', () => {
  const rendered = rendererDomAfter(createState({ title: 'one' }))
  // Fields outside the dom (for example the stored width) do not produce commands.
  expect(RenderTitleBar.renderTitleBar(rendered, { ...rendered, x: 5 })).toStrictEqual([])
})

test('patch updates use the dom the renderer holds, not the previous state object', () => {
  const first = rendererDomAfter(createState({ title: 'one', windowFocused: true }))
  // A state update that did not render (dom still the one from `first`).
  const unrendered = { ...first, title: 'two' }
  const second = { ...unrendered, windowFocused: false }
  const result = RenderTitleBar.renderTitleBar(first, second)
  expect(result[0]).toBe('Viewlet.setPatches')
  expect(RenderTitleBar.renderTitleBar(first, first)).toStrictEqual([])
})

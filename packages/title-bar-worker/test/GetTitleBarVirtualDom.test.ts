import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getTitleBarVirtualDom } from '../src/parts/GetTitleBarVirtualDom/GetTitleBarVirtualDom.ts'

test('getTitleBarVirtualDom - excludes disabled menu bar from children', () => {
  const state = {
    ...createDefaultState(),
    titleBarMenuBarEnabled: false,
  }

  const dom = getTitleBarVirtualDom(state)

  expect(dom[0].childCount).toBe(3)
  expect(dom).not.toContainEqual(expect.objectContaining({ className: expect.stringContaining('TitleBarMenuBar') }))
})

test('getTitleBarVirtualDom - shows command center instead of title', () => {
  const state = {
    ...createDefaultState(),
    commandCenterEnabled: true,
  }

  const dom = getTitleBarVirtualDom(state)

  expect(dom[0].childCount).toBe(4)
  expect(dom).toContainEqual(expect.objectContaining({ className: 'TitleBarCommandCenter' }))
  expect(dom).not.toContainEqual(expect.objectContaining({ className: 'TitleBarTitle' }))
})

test('getTitleBarVirtualDom - omits sidebar content when hidden but keeps window buttons', () => {
  const state = {
    ...createDefaultState(),
    showSideBarThings: false,
  }

  const dom = getTitleBarVirtualDom(state)

  expect(dom[0].childCount).toBe(1)
  expect(dom).toHaveLength(2)
  expect(dom).toContainEqual(expect.objectContaining({ className: expect.stringContaining('TitleBarButtons') }))
  expect(dom).not.toContainEqual(expect.objectContaining({ className: expect.stringContaining('TitleBarMenuBar') }))
  expect(dom).not.toContainEqual(expect.objectContaining({ className: 'TitleBarTitle' }))
})

test('getTitleBarVirtualDom - restores configured sidebar content when shown again', () => {
  const state = {
    ...createDefaultState(),
    showSideBarThings: true,
  }

  const dom = getTitleBarVirtualDom(state)

  expect(dom[0].childCount).toBe(4)
  expect(dom).toContainEqual(expect.objectContaining({ className: expect.stringContaining('TitleBarMenuBar') }))
  expect(dom).toContainEqual(expect.objectContaining({ className: 'TitleBarTitle' }))
})

test('getTitleBarVirtualDom - focused window uses the active title bar class', () => {
  const dom = getTitleBarVirtualDom({ ...createDefaultState(), windowFocused: true })

  expect(dom[0]).toStrictEqual(expect.objectContaining({ className: 'Viewlet TitleBar TitleBarActive', id: 'TitleBar' }))
})

test('getTitleBarVirtualDom - blurred window drops the active title bar class', () => {
  const dom = getTitleBarVirtualDom({ ...createDefaultState(), windowFocused: false })

  expect(dom[0]).toStrictEqual(expect.objectContaining({ className: 'Viewlet TitleBar', id: 'TitleBar' }))
  expect(dom[0].className).not.toContain('TitleBarActive')
})

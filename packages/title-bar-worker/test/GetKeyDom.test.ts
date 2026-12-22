import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getKeyDom } from '../src/parts/GetKeyDom/GetKeyDom.ts'

test('getKeyDom - basic key', () => {
  const result = getKeyDom(29) // 'A' key
  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: ClassNames.MenuItemKeyBinding,
    type: VirtualDomElements.Span,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: 'A',
    type: VirtualDomElements.Text,
  })
})

test('getKeyDom - ctrl key', () => {
  const result = getKeyDom(2048 + 29) // Ctrl+A (2048 is CtrlCmd, 29 is KeyA)
  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: ClassNames.MenuItemKeyBinding,
    type: VirtualDomElements.Span,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: 'Ctrl+A',
    type: VirtualDomElements.Text,
  })
})

test('getKeyDom - ctrl+shift key', () => {
  const result = getKeyDom(2048 + 1024 + 29) // Ctrl+Shift+A (2048 is CtrlCmd, 1024 is Shift, 29 is KeyA)
  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: ClassNames.MenuItemKeyBinding,
    type: VirtualDomElements.Span,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: 'Ctrl+Shift+A',
    type: VirtualDomElements.Text,
  })
})

test('getKeyDom - shift key', () => {
  const result = getKeyDom(1024 + 29) // Shift+A (1024 is Shift, 29 is KeyA)
  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: ClassNames.MenuItemKeyBinding,
    type: VirtualDomElements.Span,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: 'Shift+A',
    type: VirtualDomElements.Text,
  })
})

test('getKeyDom - alt+shift key', () => {
  const result = getKeyDom(512 + 1024 + 29)
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: 'Alt+Shift+A',
    type: VirtualDomElements.Text,
  })
})

test.each([
  [2048 + 88, 'Ctrl+/'],
  [2048 + 89, 'Ctrl+`'],
  [2048 + 91, 'Ctrl+\\'],
  [2048 + 96, 'Ctrl+NumPad0'],
  [67, 'F11'],
])('getKeyDom - special key %s', (key, expected) => {
  const result = getKeyDom(key)
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: expected,
    type: VirtualDomElements.Text,
  })
})

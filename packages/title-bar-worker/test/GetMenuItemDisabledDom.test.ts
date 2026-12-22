import { expect, test } from '@jest/globals'
import { VirtualDomElements, AriaRoles } from '@lvce-editor/virtual-dom-worker'
import type { VisibleMenuItem } from '../src/parts/VisibleMenuItem/VisibleMenuItem.ts'
import * as GetMenuItemDisabledDom from '../src/parts/GetMenuItemDisabledDom/GetMenuItemDisabledDom.ts'

test.each([
  {
    name: 'getMenuItemDisabledDom - basic disabled menu item',
    value: 0,
    value2: false,
    value3: false,
    value4: 'Disabled Item',
    value5: 0,
    value6: 'Disabled Item',
  },
  {
    name: 'getMenuItemDisabledDom - disabled menu item with different label',
    value: 0,
    value2: false,
    value3: false,
    value4: 'Another Disabled Item',
    value5: 0,
    value6: 'Another Disabled Item',
  },
  {
    name: 'getMenuItemDisabledDom - ignores other menuItem properties',
    value: 123,
    value2: true,
    value3: true,
    value4: 'Test Item',
    value5: 5,
    value6: 'Test Item',
  },
] as const)('$name', ({ value, value2, value3, value4, value5, value6 }) => {
  const menuItem: VisibleMenuItem = {
    flags: value,
    isExpanded: value2,
    isFocused: value3,
    key: 0,
    label: value4,
    level: value5,
  }

  const result = GetMenuItemDisabledDom.getMenuItemDisabledDom(menuItem)

  expect(result).toStrictEqual([
    {
      ariaDisabled: true,
      childCount: 1,
      className: 'MenuItem MenuItemDisabled',
      disabled: true,
      role: AriaRoles.MenuItem,
      tabIndex: -1,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: value6,
      type: VirtualDomElements.Text,
    },
  ])
})

test('getMenuItemDisabledDom - empty label', () => {
  const menuItem: VisibleMenuItem = {
    flags: 0,
    isExpanded: false,
    isFocused: false,
    key: 0,
    label: '',
    level: 0,
  }

  const result = GetMenuItemDisabledDom.getMenuItemDisabledDom(menuItem)

  expect(result).toStrictEqual([
    {
      ariaDisabled: true,
      childCount: 1,
      className: 'MenuItem MenuItemDisabled',
      disabled: true,
      role: AriaRoles.MenuItem,
      tabIndex: -1,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: '',
      type: VirtualDomElements.Text,
    },
  ])
})

test('getMenuItemDisabledDom - returns same structure regardless of input', () => {
  const menuItem1: VisibleMenuItem = {
    flags: 1,
    isExpanded: true,
    isFocused: true,
    key: 0,
    label: 'Item 1',
    level: 2,
  }

  const menuItem2: VisibleMenuItem = {
    flags: 0,
    isExpanded: false,
    isFocused: false,
    key: 0,
    label: 'Item 2',
    level: 0,
  }

  const result1 = GetMenuItemDisabledDom.getMenuItemDisabledDom(menuItem1)
  const result2 = GetMenuItemDisabledDom.getMenuItemDisabledDom(menuItem2)

  // Both should have the same structure, only the text content should differ
  expect(result1).toHaveLength(2)
  expect(result2).toHaveLength(2)
  expect(result1[0]).toStrictEqual(result2[0]) // Same div structure
  expect(result1[1].text).toBe('Item 1')
  expect(result2[1].text).toBe('Item 2')
})

test('getMenuItemDisabledDom - keybinding', () => {
  const menuItem: VisibleMenuItem = {
    flags: 0,
    isExpanded: false,
    isFocused: false,
    key: 2048 + 47,
    label: 'Save',
    level: 0,
  }

  const result = GetMenuItemDisabledDom.getMenuItemDisabledDom(menuItem)

  expect(result[0].childCount).toBe(2)
  expect(result.at(-1)).toStrictEqual({
    childCount: 0,
    text: 'Ctrl+S',
    type: VirtualDomElements.Text,
  })
})

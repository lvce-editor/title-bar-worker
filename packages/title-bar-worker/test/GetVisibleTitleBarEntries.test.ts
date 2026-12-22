import { expect, test } from '@jest/globals'
import type { ComputedTitleBarEntry, OverflowTitleBarEntry, TitleBarEntry } from '../src/parts/TitleBarEntry/TitleBarEntry.ts'
import * as GetVisibleTitleBarEntries from '../src/parts/GetVisibleTitleBarEntries/GetVisibleTitleBarEntries.ts'
import * as Icon from '../src/parts/Icon/Icon.ts'
import * as TitleBarMenuBarStrings from '../src/parts/TitleBarMenuBarStrings/TitleBarMenuBarStrings.ts'

const createEntry = (label: string, width: number): TitleBarEntry => ({
  label,
  width,
})

const getOverflowEntry = (entry: ComputedTitleBarEntry<TitleBarEntry>): OverflowTitleBarEntry<TitleBarEntry> => {
  if (!('hiddenEntries' in entry)) {
    throw new Error('Expected overflow entry')
  }
  return entry
}

test('getVisibleTitleBarEntries - should return empty array for empty entries', () => {
  const entries: readonly TitleBarEntry[] = []
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 0, false)
  expect(result).toStrictEqual([])
})

test('getVisibleTitleBarEntries - should return all entries when they fit within width', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 0, false)

  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({ isFocused: true, isOpen: false, label: 'File', width: 30 })
  expect(result[1]).toStrictEqual({ isFocused: false, isOpen: false, label: 'Edit', width: 30 })
  expect(result[2]).toStrictEqual({ isFocused: false, isOpen: false, label: 'View', width: 30 })
})

test('getVisibleTitleBarEntries - should stop when total width exceeds available width', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 50)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 60, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: true,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[0]).hiddenEntries).toStrictEqual(entries)
})

test('getVisibleTitleBarEntries - should add isFocused property correctly', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 1, false)

  expect(result[0].isFocused).toBe(false)
  expect(result[1].isFocused).toBe(true)
  expect(result[2].isFocused).toBe(false)
})

test('getVisibleTitleBarEntries - should add isOpen property when menu is open and index matches', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 1, true)

  expect(result[0].isOpen).toBe(false)
  expect(result[1].isOpen).toBe(true)
  expect(result[2].isOpen).toBe(false)
})

test('getVisibleTitleBarEntries - should not set isOpen when menu is closed', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 1, false)

  expect(result[0].isOpen).toBe(false)
  expect(result[1].isOpen).toBe(false)
  expect(result[2].isOpen).toBe(false)
})

test('getVisibleTitleBarEntries - should add more icon when entries overflow', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30), createEntry('Help', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 0, false)

  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({ isFocused: true, isOpen: false, label: 'File', width: 30 })
  expect(result[1]).toStrictEqual({ isFocused: false, isOpen: false, label: 'Edit', width: 30 })
  expect(result[2]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: false,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[2]).hiddenEntries).toStrictEqual([entries[2], entries[3]])
})

test('getVisibleTitleBarEntries - should remove last entry if more icon still causes overflow', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30), createEntry('Help', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 65, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: true,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[0]).hiddenEntries).toStrictEqual(entries)
})

test('getVisibleTitleBarEntries - should handle single entry that fits', () => {
  const entries = [createEntry('File', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toStrictEqual({ isFocused: true, isOpen: false, label: 'File', width: 30 })
})

test('getVisibleTitleBarEntries - should handle single entry that exceeds width', () => {
  const entries = [createEntry('File', 100)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 50, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: true,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[0]).hiddenEntries).toStrictEqual(entries)
})

test('getVisibleTitleBarEntries - should handle focusedIndex out of bounds', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 5, false)

  expect(result).toHaveLength(2)
  expect(result[0].isFocused).toBe(false)
  expect(result[1].isFocused).toBe(false)
})

test('getVisibleTitleBarEntries - should handle negative focusedIndex', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, -1, false)

  expect(result).toHaveLength(2)
  expect(result[0].isFocused).toBe(false)
  expect(result[1].isFocused).toBe(false)
})

test('getVisibleTitleBarEntries - should preserve all original entry properties', () => {
  const entries = [
    { ariaLabel: 'File menu', icon: 'file-icon', label: 'File', width: 30 },
    { ariaLabel: 'Edit menu', icon: 'edit-icon', label: 'Edit', width: 30 },
  ]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 0, false)

  expect(result[0]).toStrictEqual({
    ariaLabel: 'File menu',
    icon: 'file-icon',
    isFocused: true,
    isOpen: false,
    label: 'File',
    width: 30,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Edit menu',
    icon: 'edit-icon',
    isFocused: false,
    isOpen: false,
    label: 'Edit',
    width: 30,
  })
})

test('getVisibleTitleBarEntries - should handle exact width match', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 60, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: true,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[0]).hiddenEntries).toStrictEqual(entries)
})

test('getVisibleTitleBarEntries - should handle width just below threshold for more icon', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 60, 0, false)

  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: true,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[0]).hiddenEntries).toStrictEqual(entries)
})

test('getVisibleTitleBarEntries - should show entry with more icon when there is space', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 70, 0, false)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({ isFocused: true, isOpen: false, label: 'File', width: 30 })
  expect(result[1]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    id: GetVisibleTitleBarEntries.OverflowMenuId,
    isFocused: false,
    isOpen: false,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[1]).hiddenEntries).toStrictEqual([entries[1], entries[2]])
})

test('getVisibleTitleBarEntries - should calculate more icon width correctly', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 60, 0, false)

  const moreIcon = result.at(-1)
  expect(moreIcon).toBeDefined()
  if (!moreIcon) {
    throw new Error('Expected overflow entry')
  }
  expect(moreIcon.icon).toBe(Icon.Ellipsis)
  expect(moreIcon.width).toBe(38)
})

test('getVisibleTitleBarEntries - should handle multiple entries with overflow', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30), createEntry('Help', 30), createEntry('About', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 60, 0, false)

  expect(result.length).toBeGreaterThan(0)
  const lastEntry = result.at(-1)
  expect(lastEntry).toBeDefined()
  if (!lastEntry) {
    throw new Error('Expected overflow entry')
  }
  expect(lastEntry.icon).toBe(Icon.Ellipsis)
})

test('getVisibleTitleBarEntries - should handle isOpen true with matching focusedIndex', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]
  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 100, 2, true)

  expect(result[0].isOpen).toBe(false)
  expect(result[1].isOpen).toBe(false)
  expect(result[2].isOpen).toBe(true)
  expect(result[2].isFocused).toBe(true)
})

test('getVisibleTitleBarEntries - should keep hidden entries on overflow item', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30), createEntry('Help', 30)]

  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 70, 0, false)

  expect(result).toHaveLength(2)
  expect(result[1]).toMatchObject({
    ariaLabel: TitleBarMenuBarStrings.moreDot(),
    icon: Icon.Ellipsis,
    label: '...',
    width: 38,
  })
  expect(getOverflowEntry(result[1]).hiddenEntries).toStrictEqual([entries[1], entries[2], entries[3]])
})

test('getVisibleTitleBarEntries - should focus overflow item when focusedIndex matches it', () => {
  const entries = [createEntry('File', 30), createEntry('Edit', 30), createEntry('View', 30)]

  const result = GetVisibleTitleBarEntries.getVisibleTitleBarEntries(entries, 70, 1, true)

  expect(result).toHaveLength(2)
  expect(result[1]).toMatchObject({
    isFocused: true,
    isOpen: true,
    label: '...',
  })
})

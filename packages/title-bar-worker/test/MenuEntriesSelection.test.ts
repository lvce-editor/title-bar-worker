import { expect, test } from '@jest/globals'
import { getMenuEntries } from '../src/parts/MenuEntriesSelection/MenuEntriesSelection.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'

const columnSelectionModeId = 'columnSelectionMode'

const getEditorCommandEntries = (hasActiveTextEditor?: boolean): ReturnType<typeof getMenuEntries> => {
  return getMenuEntries(hasActiveTextEditor).filter((entry) => entry.command && entry.id !== columnSelectionModeId)
}

const getColumnSelectionModeEntry = (
  hasActiveTextEditor: boolean,
  columnSelection: boolean,
): ReturnType<typeof getMenuEntries>[number] | undefined => {
  return getMenuEntries(hasActiveTextEditor, columnSelection).find((entry) => entry.id === columnSelectionModeId)
}

test('getMenuEntries disables every editor command without an active text editor', () => {
  const commandEntries = getEditorCommandEntries()

  expect(commandEntries).not.toHaveLength(0)
  expect(commandEntries.every((entry) => entry.flags === MenuItemFlags.Disabled)).toBe(true)
})

test('getMenuEntries restores editor focus after every editor command with an active text editor', () => {
  const commandEntries = getEditorCommandEntries(true)

  expect(commandEntries).not.toHaveLength(0)
  expect(commandEntries.every((entry) => entry.flags === MenuItemFlags.RestoreEditorFocus)).toBe(true)
})

test('getMenuEntries ends with a separated column selection mode entry', () => {
  const entries = getMenuEntries()

  expect(entries.at(-2)?.flags).toBe(MenuItemFlags.Separator)
  expect(entries.at(-1)).toStrictEqual({
    args: [{ 'editor.columnSelection': true }],
    command: 'Preferences.update',
    flags: MenuItemFlags.Unchecked,
    id: columnSelectionModeId,
    label: 'Column Selection Mode',
  })
})

test('getMenuEntries shows column selection mode as checked and turns it off when enabled', () => {
  const entry = getColumnSelectionModeEntry(false, true)

  expect(entry?.flags).toBe(MenuItemFlags.Checked)
  expect(entry?.args).toStrictEqual([{ 'editor.columnSelection': false }])
})

test('getMenuEntries keeps column selection mode available with an active text editor', () => {
  expect(getColumnSelectionModeEntry(true, false)?.flags).toBe(MenuItemFlags.Unchecked)
  expect(getColumnSelectionModeEntry(true, true)?.flags).toBe(MenuItemFlags.Checked)
})

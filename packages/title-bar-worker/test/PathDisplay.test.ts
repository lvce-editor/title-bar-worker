import { expect, test } from '@jest/globals'
import * as PathDisplay from '../src/parts/PathDisplay/PathDisplay.ts'

test('getPath - decodes file uri paths', () => {
  expect(PathDisplay.getPath('file:///home/user/workspace%20with%20spaces%20%E2%80%93%20%C3%BC')).toBe('/home/user/workspace with spaces – ü')
})

test('getPath - keeps malformed file uri paths', () => {
  expect(PathDisplay.getPath('file:///work/%ZZ')).toBe('/work/%ZZ')
})

test('getPath - returns other uris unchanged', () => {
  expect(PathDisplay.getPath('/some/other/path')).toBe('/some/other/path')
  expect(PathDisplay.getPath('remote-ssh://dev/work')).toBe('remote-ssh://dev/work')
})

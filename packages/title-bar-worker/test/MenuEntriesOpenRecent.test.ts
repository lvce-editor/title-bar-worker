import { expect, test } from '@jest/globals'
import { PlainMessagePortRpc } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as MenuEntriesOpenRecent from '../src/parts/MenuEntriesOpenRecent/MenuEntriesOpenRecent.ts'
import * as MenuEntrySeparator from '../src/parts/MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'
import { mockMenuWorker, SendMessagePortToMenuWorker } from '../test-support/MockMenuWorker.ts'

test('getMenuEntries - requests open recent entries from menu worker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    ...mockMenuWorker(['file:///home/user/workspace%20%E2%80%93%20%C3%BC', 'file:///usr/lib/lvce/resources/app/playground']),
  })

  const result = await MenuEntriesOpenRecent.getMenuEntries(10)
  expect(result).toEqual([
    {
      args: ['file:///home/user/workspace%20%E2%80%93%20%C3%BC'],
      command: 'Workspace.setUri',
      flags: MenuItemFlags.None,
      label: '~/workspace – ü',
    },
    {
      args: ['file:///usr/lib/lvce/resources/app/playground'],
      command: 'Workspace.setUri',
      flags: MenuItemFlags.None,
      label: '/usr/lib/lvce/resources/app/playground',
    },
    MenuEntrySeparator.menuEntrySeparator,
    {
      command: 'QuickPick.showRecent',
      flags: MenuItemFlags.None,
      id: 'more',
      label: 'More ...',
    },
    MenuEntrySeparator.menuEntrySeparator,
    {
      command: 'RecentlyOpened.clearRecentlyOpened',
      flags: MenuItemFlags.None,
      id: 'clearRecentlyOpened',
      label: 'Clear Recently Opened',
    },
  ])
  expect(mockRpc.invocations.map(([command]) => command)).toEqual([SendMessagePortToMenuWorker])
})

test('getMenuEntries - forwards the recent entry limit and closes the connection', async () => {
  const requests: unknown[][] = []
  let closed = false
  using _mockRpc = RendererWorker.registerMockRpc({
    async [SendMessagePortToMenuWorker](port: MessagePort): Promise<void> {
      port.addEventListener('close', () => {
        closed = true
      })
      await PlainMessagePortRpc.create({
        commandMap: {
          'Menu.getOpenRecentMenuEntries': (...args: unknown[]) => {
            requests.push(args)
            return []
          },
        },
        messagePort: port,
      })
    },
  })

  await expect(MenuEntriesOpenRecent.getMenuEntries(3)).resolves.toEqual([])
  expect(requests).toEqual([[3]])
  await new Promise((resolve) => setTimeout(resolve, 0))
  expect(closed).toBe(true)
})

test('getMenuEntries - closes the connection when the request fails', async () => {
  let closed = false
  using _mockRpc = RendererWorker.registerMockRpc({
    async [SendMessagePortToMenuWorker](port: MessagePort): Promise<void> {
      port.addEventListener('close', () => {
        closed = true
      })
      await PlainMessagePortRpc.create({
        commandMap: {
          'Menu.getOpenRecentMenuEntries': () => {
            throw new Error('menu worker failed')
          },
        },
        messagePort: port,
      })
    },
  })

  await expect(MenuEntriesOpenRecent.getMenuEntries(10)).rejects.toThrow('menu worker failed')
  await new Promise((resolve) => setTimeout(resolve, 0))
  expect(closed).toBe(true)
})

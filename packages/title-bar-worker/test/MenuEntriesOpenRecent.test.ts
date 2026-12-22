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
  expect(result).toStrictEqual([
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
  expect(mockRpc.invocations.map(([command]) => command)).toStrictEqual([SendMessagePortToMenuWorker])
})

test('getMenuEntries - forwards the recent entry limit and closes the connection', async () => {
  const requests: unknown[][] = []
  const { promise: closed, resolve: resolveClosed } = Promise.withResolvers<void>()
  using _mockRpc = RendererWorker.registerMockRpc({
    async [SendMessagePortToMenuWorker](port: MessagePort): Promise<void> {
      port.addEventListener('close', () => {
        resolveClosed()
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

  await expect(MenuEntriesOpenRecent.getMenuEntries(3)).resolves.toStrictEqual([])
  expect(requests).toStrictEqual([[3]])
  await expect(closed).resolves.toBeUndefined()
})

test('getMenuEntries - closes the connection when the request fails', async () => {
  const { promise: closed, resolve: resolveClosed } = Promise.withResolvers<void>()
  using _mockRpc = RendererWorker.registerMockRpc({
    async [SendMessagePortToMenuWorker](port: MessagePort): Promise<void> {
      port.addEventListener('close', () => {
        resolveClosed()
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
  await expect(closed).resolves.toBeUndefined()
})

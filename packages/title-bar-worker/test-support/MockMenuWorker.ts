import { PlainMessagePortRpc } from '@lvce-editor/rpc'

const HomeDirRegex = /^\/(?:home|Users)\/[^/]+/

const getLabel = (uri: string): string => {
  const path = uri.startsWith('file://') ? decodeURIComponent(uri.slice('file://'.length)) : uri
  const homeDir = HomeDirRegex.exec(path)?.[0]
  if (homeDir) {
    return `~${path.slice(homeDir.length)}`
  }
  return path
}

const separator = { command: '', flags: 1, id: 'separator', label: '' }

// Mirrors menu-worker's Menu.getOpenRecentMenuEntries response shape.
export const getOpenRecentMenuEntries = (recentlyOpened: readonly string[], maxMenuRecentEntries: number): readonly unknown[] => {
  const recent = recentlyOpened
    .slice(0, maxMenuRecentEntries)
    .map((uri) => ({ args: [uri], command: 'Workspace.setUri', flags: 0, label: getLabel(uri) }))
  return [
    ...recent,
    ...(recent.length > 0 ? [separator] : []),
    { command: 'QuickPick.showRecent', flags: 0, id: 'more', label: 'More ...' },
    separator,
    { command: 'RecentlyOpened.clearRecentlyOpened', flags: 0, id: 'clearRecentlyOpened', label: 'Clear Recently Opened' },
  ]
}

export const SendMessagePortToMenuWorker = 'SendMessagePortToExtensionHostWorker.sendMessagePortToMenuWorker'

export const mockMenuWorker = (recentlyOpened: readonly string[]): Record<string, (port: MessagePort) => Promise<void>> => {
  return {
    async [SendMessagePortToMenuWorker](port: MessagePort): Promise<void> {
      const rpc = await PlainMessagePortRpc.create({
        commandMap: {
          'Menu.getOpenRecentMenuEntries': (maxMenuRecentEntries: number) => getOpenRecentMenuEntries(recentlyOpened, maxMenuRecentEntries),
        },
        messagePort: port,
      })
      port.addEventListener('close', () => {
        void rpc.dispose()
      })
    },
  }
}

import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { launchMenuWorker } from '../LaunchMenuWorker/LaunchMenuWorker.ts'

export const getMenuEntries = async (maxMenuRecentEntries: number): Promise<readonly MenuEntry[]> => {
  const rpc = await launchMenuWorker()
  try {
    const entries = await rpc.invoke('Menu.getOpenRecentMenuEntries', maxMenuRecentEntries)
    return entries as readonly MenuEntry[]
  } finally {
    await rpc.dispose()
  }
}

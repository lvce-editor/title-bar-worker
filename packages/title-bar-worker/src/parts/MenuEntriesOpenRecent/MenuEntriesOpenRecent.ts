import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { launchMenuWorker } from '../LaunchMenuWorker/LaunchMenuWorker.ts'

export const getMenuEntries = async (maxMenuRecentEntries: number): Promise<readonly MenuEntry[]> => {
  const rpc = await launchMenuWorker()
  try {
    return await rpc.invoke('Menu.getOpenRecentMenuEntries', maxMenuRecentEntries)
  } finally {
    await rpc.dispose()
  }
}

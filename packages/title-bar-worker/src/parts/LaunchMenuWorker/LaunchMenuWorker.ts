import { TransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'

export interface MenuWorkerRpc {
  readonly dispose: () => Promise<void>
  readonly invoke: (method: string, ...params: readonly unknown[]) => Promise<unknown>
}

export const launchMenuWorker = async (): Promise<MenuWorkerRpc> => {
  const rpc = await TransferMessagePortRpcParent.create({
    commandMap: {},
    async send(port): Promise<void> {
      await RendererWorker.invokeAndTransfer('SendMessagePortToExtensionHostWorker.sendMessagePortToMenuWorker', port)
    },
  })
  return rpc
}

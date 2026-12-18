import { LazyTransferMessagePortRpcParent, WebWorkerRpcClient } from '@lvce-editor/rpc'
import { MainAreaWorker, RendererWorker, TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeMainProcess } from '../InitializeMainProcess/InitializeMainProcess.ts'
import * as RegisterCacheWorker from '../RegisterCacheWorker/RegisterCacheWorker.ts'
import { registerCommands } from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

const registerTextMeasurementWorker = async (): Promise<void> => {
  const lazyRpc = await LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    async send(port): Promise<void> {
      try {
        await RendererWorker.sendMessagePortToTextMeasurementWorker(port)
      } catch (error) {
        // The lazy RPC retains a failed connection promise. Let the next measurement retry.
        await registerTextMeasurementWorker()
        throw error
      }
    },
  })
  TextMeasurementWorker.set(lazyRpc)
}

const registerMainAreaWorker = async (): Promise<void> => {
  const lazyRpc = await LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    async send(port): Promise<void> {
      try {
        await RendererWorker.invokeAndTransfer(
          'SendMessagePortToExtensionHostWorker.sendMessagePortToMainAreaWorker',
          port,
          'MainArea.handleTestWorkerMessagePort',
          undefined,
        )
      } catch (error) {
        await registerMainAreaWorker()
        throw error
      }
    },
  })
  MainAreaWorker.set(lazyRpc)
}

export const listen = async (): Promise<void> => {
  registerCommands(CommandMap.commandMap)
  const rpc = await WebWorkerRpcClient.create({
    commandMap: CommandMap.commandMap,
  })
  RendererWorker.set(rpc)
  await RegisterCacheWorker.registerCacheWorker()
  await registerTextMeasurementWorker()
  await registerMainAreaWorker()
  // Registers the main process connection lazily; no message port is sent until something invokes MainProcess.
  await initializeMainProcess()
}

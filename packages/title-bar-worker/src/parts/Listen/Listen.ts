import { WebWorkerRpcClient } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeMainProcess } from '../InitializeMainProcess/InitializeMainProcess.ts'
import { registerCommands } from '../TitleBarMenuBarStates/TitleBarMenuBarStates.ts'

export const listen = async (): Promise<void> => {
  registerCommands(CommandMap.commandMap)
  const rpc = await WebWorkerRpcClient.create({
    commandMap: CommandMap.commandMap,
  })
  RendererWorker.set(rpc)
  await RendererWorker.initializeCacheWorker()
  await RendererWorker.initializeTextMeasurementWorker()
  await RendererWorker.initializeMainAreaWorkerForWorker()
  // Registers the main process connection lazily; no message port is sent until something invokes MainProcess.
  await initializeMainProcess()
}

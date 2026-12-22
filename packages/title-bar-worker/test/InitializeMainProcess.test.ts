import { expect, test } from '@jest/globals'
import { RpcId } from '@lvce-editor/constants'
import { get, MainProcess, RendererWorker } from '@lvce-editor/rpc-registry'
import { initializeMainProcess } from '../src/parts/InitializeMainProcess/InitializeMainProcess.ts'

test('initializes a lazy direct connection to the main process', async () => {
  const connected = Promise.withResolvers<void>()
  using mockRendererWorkerRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToMainProcess.sendMessagePortToMainProcess'() {
      connected.resolve()
    },
  })

  await initializeMainProcess()
  expect(mockRendererWorkerRpc.invocations).toStrictEqual([])

  const rpc = get(RpcId.MainProcess)
  rpc.send('test')
  await connected.promise
  expect(mockRendererWorkerRpc.invocations).toStrictEqual([
    ['SendMessagePortToMainProcess.sendMessagePortToMainProcess', expect.anything(), 'HandleElectronMessagePort.handleElectronMessagePort', 0],
  ])
  await rpc.dispose()
})

test('preserves an existing main process connection', async () => {
  using rpc = MainProcess.registerMockRpc({})
  await initializeMainProcess()
  expect(get(RpcId.MainProcess)).toBe(rpc)
})

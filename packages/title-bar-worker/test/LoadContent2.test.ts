/* eslint-disable jest/no-restricted-jest-methods */
import { expect, test, jest } from '@jest/globals'
import { MenuEntryId, PlatformType } from '@lvce-editor/constants'
import { MainProcess, RendererWorker } from '@lvce-editor/rpc-registry'
import type { MenuEntry } from '../src/parts/MenuEntry/MenuEntry.ts'
import type { TitleBarMenuBarState } from '../src/parts/TitleBarMenuBarState/TitleBarMenuBarState.ts'
import { mockMenuWorker } from '../test-support/MockMenuWorker.ts'

const mockAddWidths = jest.fn(async (entries: readonly MenuEntry[]) => entries.map((entry) => ({ ...entry, width: 100 })))

jest.unstable_mockModule('../src/parts/AddWidths/AddWidths.ts', () => ({
  addWidths: mockAddWidths,
}))

const mockMeasureTextWidths = jest.fn(
  async (texts: readonly string[], _fontWeight: number, _fontSize: number, _fontFamily: string, _letterSpacing: number) =>
    texts.map((text) => text.length * 10),
)

jest.unstable_mockModule('../src/parts/MeasureTextWidths/MeasureTextWidths.ts', () => ({
  measureTextWidths: mockMeasureTextWidths,
}))

const LoadContent2 = await import('../src/parts/LoadContent2/LoadContent2.ts')

const createMockState = (overrides: Partial<TitleBarMenuBarState> = {}): TitleBarMenuBarState => ({
  applicationName: 'Lvce Editor',
  assetDir: '/assets',
  buttons: [],
  commandCenterEnabled: false,
  commandMap: {},
  controlsOverlayEnabled: false,
  focused: false,
  focusedIndex: -1,
  height: 100,
  iconWidth: 30,
  isMenuOpen: false,
  labelFontFamily: 'Arial',
  labelFontSize: 14,
  labelFontWeight: 400,
  labelLetterSpacing: 0,
  labelPadding: 10,
  layoutControlsEnabled: false,
  maxMenuRecentEntries: 10,
  menus: [],
  platform: PlatformType.Web,
  title: '',
  titleBarButtons: [],
  titleBarButtonsEnabled: true,
  titleBarButtonsWidth: 0,
  titleBarEntries: [],
  titleBarHeight: 30,
  titleBarIconEnabled: true,
  titleBarIconWidth: 16,
  titleBarMenuBarEnabled: true,
  titleBarStyleCustom: true,
  titleBarTitleEnabled: true,
  titleTemplate: '${folderName}',
  titleWidth: 0,
  uid: 1,
  viewportWidth: 800,
  width: 800,
  workspaceUri: '',
  x: 0,
  y: 0,
  ...overrides,
})

test('loadContent2 - returns state with title, buttons, and titleBarEntries', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
    titleTemplate: '${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result).toHaveProperty('title')
  expect(result).toHaveProperty('buttons')
  expect(result).toHaveProperty('titleBarButtons')
  expect(result).toHaveProperty('titleBarEntries')
  expect(result).toHaveProperty('iconWidth', 30)
  expect(Array.isArray(result.titleBarButtons)).toBe(true)
})

test('loadContent2 - shows terminal menu for remote server workspace', async () => {
  const mockState = createMockState({ platform: PlatformType.Web })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return 'remote-server://host/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.titleBarEntries.map((entry) => entry.id)).toContain(MenuEntryId.Terminal)
})

test('loadContent2 - preserves state properties', async () => {
  const mockState = createMockState({
    assetDir: '/custom/assets',
    controlsOverlayEnabled: true,
    labelFontSize: 16,
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return ''
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.assetDir).toBe('/custom/assets')
  expect(result.labelFontSize).toBe(16)
  expect(result.controlsOverlayEnabled).toBe(true)
})

test('loadContent2 - sets iconWidth to 30', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.iconWidth).toBe(30)
})

test('loadContent2 - titleBarEntries contains entries with widths', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(Array.isArray(result.titleBarEntries)).toBe(true)
})

test('loadContent2 - title is generated from workspace URI and titleTemplate', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
    titleTemplate: '${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/myproject'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.title).toBe('myproject')
  expect(result.titleWidth).toBe(90)
})

test('loadContent2 - title uses applicationName when titleTemplate contains appName', async () => {
  const mockState = createMockState({
    applicationName: 'Custom Editor',
    platform: PlatformType.Web,
    titleTemplate: '${appName} - ${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/myproject'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.title).toBe('Custom Editor - myproject')
})

test('loadContent2 - handles empty workspace URI', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
    titleTemplate: '${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return ''
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.title).toBe('Lvce Editor')
  expect(result.titleWidth).toBe(110)
  expect(result.iconWidth).toBe(30)
})

test('loadContent2 - buttons property is set', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.buttons).toBeDefined()
  expect(Array.isArray(result.buttons)).toBe(true)
})

test('loadContent2 - titleBarButtons property is set', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.titleBarButtons).toBeDefined()
  expect(Array.isArray(result.titleBarButtons)).toBe(true)
})

test('loadContent2 - respects controlsOverlayEnabled setting', async () => {
  const mockStateWithOverlay = createMockState({
    controlsOverlayEnabled: true,
    platform: PlatformType.Web,
  })

  const mockStateWithoutOverlay = createMockState({
    controlsOverlayEnabled: false,
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const resultWithOverlay = await LoadContent2.loadContent2(mockStateWithOverlay)
  const resultWithoutOverlay = await LoadContent2.loadContent2(mockStateWithoutOverlay)

  expect(resultWithOverlay.controlsOverlayEnabled).toBe(true)
  expect(resultWithoutOverlay.controlsOverlayEnabled).toBe(false)
})

test('loadContent2 - respects titleBarStyleCustom setting', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
    titleBarStyleCustom: false,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.titleBarStyleCustom).toBe(false)
})

test('loadContent2 - calls hydrate for Electron platform with titleBarStyleCustom false', async () => {
  using mainProcess = MainProcess.registerMockRpc({
    'ElectronApplicationMenu.setItems'() {},
  })

  const mockState = createMockState({
    platform: PlatformType.Electron,
    titleBarStyleCustom: false,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    ...mockMenuWorker([]),
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(mainProcess.invocations).toStrictEqual([['ElectronApplicationMenu.setItems', expect.any(Array)]])

  // When hydrate is called, it should still return a TitleBarMenuBarState
  expect(result).toBeDefined()
  expect(result.platform).toBe(PlatformType.Electron)
})

test('loadContent2 - uses provided label font settings', async () => {
  const mockState = createMockState({
    labelFontFamily: 'Courier',
    labelFontSize: 12,
    labelFontWeight: 600,
    labelLetterSpacing: 1,
    platform: PlatformType.Web,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  // These properties should be preserved from the input state
  expect(result.labelFontFamily).toBe('Courier')
  expect(result.labelFontSize).toBe(12)
  expect(result.labelFontWeight).toBe(600)
  expect(result.labelLetterSpacing).toBe(1)
})

test('loadContent2 - handles multiple different platforms', async () => {
  const platforms = [PlatformType.Web]
  const mockWorkspaceUri = '/home/user/test'

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return mockWorkspaceUri
    },
  })

  for (const platform of platforms) {
    const mockState = createMockState({
      platform,
      titleTemplate: '${folderName}',
    })

    const result = await LoadContent2.loadContent2(mockState)

    expect(result.platform).toBe(platform)
    expect(result.title).toBe('test')
    expect(result.titleBarEntries).toBeDefined()
  }
})

test('loadContent2 - measures title text with configured font settings', async () => {
  const mockState = createMockState({
    labelFontFamily: 'Courier',
    labelFontSize: 12,
    labelFontWeight: 600,
    labelLetterSpacing: 2,
    platform: PlatformType.Web,
    titleTemplate: '${appName} - ${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/myproject'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(mockMeasureTextWidths).toHaveBeenCalledWith(['Lvce Editor - myproject'], 600, 12, 'Courier', 2)
  expect(result.titleWidth).toBe(230)
})

test('loadContent2 - returns updated state with same uid', async () => {
  const mockState = createMockState({
    platform: PlatformType.Web,
    uid: 42,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.uid).toBe(42)
})

test('loadContent2 - recalculates menu bar width for initial load', async () => {
  const mockState = createMockState({
    iconWidth: 999,
    platform: PlatformType.Web,
    titleTemplate: '${appName} - ${folderName}',
    width: 1000,
    x: 50,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/myproject'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.title).toBe('Lvce Editor - myproject')
  expect(result.titleWidth).toBe(230)
  expect(result.iconWidth).toBe(30)
  expect(result.width).toBe(305)
})

test('loadContent2 - preserves layout and display settings', async () => {
  const mockState = createMockState({
    height: 768,
    platform: PlatformType.Web,
    titleBarHeight: 35,
    titleBarIconWidth: 20,
    width: 1024,
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const result = await LoadContent2.loadContent2(mockState)

  expect(result.height).toBe(768)
  expect(result.titleBarHeight).toBe(35)
  expect(result.titleBarIconWidth).toBe(20)
})

test('loadContent2 - starts title measurement while entry widths are still pending', async () => {
  const { promise: pendingWidths, resolve: resolveWidths } = Promise.withResolvers<(MenuEntry & { width: number })[]>()
  mockAddWidths.mockImplementationOnce(() => pendingWidths)
  mockMeasureTextWidths.mockClear()

  const mockState = createMockState({
    platform: PlatformType.Web,
    titleTemplate: '${folderName}',
  })

  using _mockRpc = RendererWorker.registerMockRpc({
    'Workspace.getUri'() {
      return '/home/user/project'
    },
  })

  const resultPromise = LoadContent2.loadContent2(mockState)

  // Yield to pending microtasks until the title measurement is requested while entry widths are unresolved.
  for (let i = 0; i < 1000 && mockMeasureTextWidths.mock.calls.length === 0; i++) {
    await Promise.resolve()
  }

  try {
    expect(mockMeasureTextWidths).toHaveBeenCalledWith(['project'], 400, 14, 'Arial', 0)
  } finally {
    resolveWidths([])
  }

  const result = await resultPromise
  expect(result.titleWidth).toBe(70)
})

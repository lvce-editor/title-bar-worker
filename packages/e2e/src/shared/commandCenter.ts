import type { TestApi } from '@lvce-editor/test-with-playwright'

export const showCommandCenter = async ({
  expect,
  Locator,
  TitleBarMenuBar,
}: Pick<TestApi, 'expect' | 'Locator' | 'TitleBarMenuBar'>): Promise<ReturnType<TestApi['Locator']>> => {
  await TitleBarMenuBar.showCommandCenter()
  const commandCenter = Locator('.TitleBarCommandCenter')
  await expect(commandCenter).toBeVisible()
  return commandCenter
}

export const openCommandCenter = async (api: Pick<TestApi, 'expect' | 'Locator' | 'TitleBarMenuBar'>): Promise<void> => {
  await showCommandCenter(api)
  await api.TitleBarMenuBar.handleCommandCenterClick()
  await api.expect(api.Locator('.QuickPick')).toBeVisible()
  await api.expect(api.Locator('.QuickPickItem', { hasText: 'Go to File' })).toBeVisible()
}

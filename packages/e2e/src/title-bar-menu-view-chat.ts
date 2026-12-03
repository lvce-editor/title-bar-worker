import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-chat'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await Command.execute('Layout.hideSecondarySideBar')
  await selectViewMenuItem({ Command, expect, Locator, TitleBarMenuBar }, 12, 'Chat')

  const secondarySideBar = Locator('.SecondarySideBar')
  await expect(secondarySideBar).toBeVisible()
  const chatView = Locator('.SecondarySideBar .ChatView')
  await expect(chatView).toBeVisible()
}

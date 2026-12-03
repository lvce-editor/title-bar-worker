import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-problems'

export const test: Test = async ({ Command, expect, Locator, TitleBarMenuBar }) => {
  await Command.execute('Layout.hidePanel')
  await selectViewMenuItem({ Command, expect, Locator, TitleBarMenuBar }, 14, 'Problems')

  const panel = Locator('.Panel')
  await expect(panel).toBeVisible()
  const panelTab = Locator('.PanelTab[name="Problems"]')
  await expect(panelTab).toHaveAttribute('aria-selected', 'true')
}

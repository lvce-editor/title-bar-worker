import type { Test } from '@lvce-editor/test-with-playwright'
import { selectViewMenuItem } from './shared/viewMenu.ts'

export const name = 'title-bar-menu-view-output'

export const test: Test = async ({ expect, Locator, TitleBarMenuBar }) => {
  await selectViewMenuItem({ expect, Locator, TitleBarMenuBar }, 15, 'Output')

  const panel = Locator('.Panel')
  await expect(panel).toBeVisible()
  const panelTab = Locator('.PanelTab[name="Output"]')
  await expect(panelTab).toHaveAttribute('aria-selected', 'true')
}

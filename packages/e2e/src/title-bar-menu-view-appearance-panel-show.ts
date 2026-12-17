import type { Test } from '@lvce-editor/test-with-playwright'
import { clickAppearanceMenuItem } from './_title-bar-menu-view-appearance-shared.js'

export const name = 'title-bar-menu-view-appearance-panel-show'

export const test: Test = async ({ expect, Locator, Panel, TitleBarMenuBar }) => {
  const panel = Locator('.Panel')
  await Panel.hide()
  await expect(panel).toBeHidden()

  await clickAppearanceMenuItem({ expect, Locator, TitleBarMenuBar }, 'Panel', 8)

  await expect(panel).toBeVisible()
}

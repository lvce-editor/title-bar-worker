import { expect, test } from '@jest/globals'
import { VirtualDomElements, AriaRoles } from '@lvce-editor/virtual-dom-worker'
import type { TitleBarButton } from '../src/parts/TitleBarButton/TitleBarButton.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetTitleBarButtonsVirtualDom from '../src/parts/GetTitleBarButtonsVirtualDom/GetTitleBarButtonsVirtualDom.ts'

test('getTitleBarButtonsVirtualDom - buttonsEnabled false', () => {
  const buttons: readonly TitleBarButton[] = [
    {
      icon: 'Close',
      id: 'Close',
      label: 'Close',
      onClick: DomEventListenerFunctions.HandleClickClose,
    },
  ]
  const result = GetTitleBarButtonsVirtualDom.getTitleBarButtonsVirtualDom(false, buttons)
  expect(result).toStrictEqual([])
})

test('getTitleBarButtonsVirtualDom - buttonsEnabled true with empty buttons', () => {
  const buttons: readonly TitleBarButton[] = []
  const result = GetTitleBarButtonsVirtualDom.getTitleBarButtonsVirtualDom(true, buttons)
  expect(result).toStrictEqual([
    {
      childCount: 0,
      className: 'Viewlet TitleBarButtons',
      type: VirtualDomElements.Div,
    },
  ])
})

test('getTitleBarButtonsVirtualDom - buttonsEnabled true with single button', () => {
  const buttons: readonly TitleBarButton[] = [
    {
      icon: 'Close',
      id: 'Close',
      label: 'Close',
      onClick: DomEventListenerFunctions.HandleClickClose,
    },
  ]
  const result = GetTitleBarButtonsVirtualDom.getTitleBarButtonsVirtualDom(true, buttons)
  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'Viewlet TitleBarButtons',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Close',
    childCount: 1,
    className: 'TitleBarButton TitleBarButtonClose',
    name: 'Close',
    onClick: DomEventListenerFunctions.HandleClickClose,
    type: VirtualDomElements.Button,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    className: 'MaskIcon MaskIconClose',
    role: AriaRoles.None,
    type: VirtualDomElements.I,
  })
})

test('getTitleBarButtonsVirtualDom - buttonsEnabled true with multiple buttons', () => {
  const buttons: readonly TitleBarButton[] = [
    {
      icon: 'Minimize',
      id: 'Minimize',
      label: 'Minimize',
      onClick: DomEventListenerFunctions.HandleClickMinimize,
    },
    {
      icon: 'Maximize',
      id: 'ToggleMaximize',
      label: 'Maximize',
      onClick: DomEventListenerFunctions.HandleClickToggleMaximize,
    },
    {
      icon: 'Close',
      id: 'Close',
      label: 'Close',
      onClick: DomEventListenerFunctions.HandleClickClose,
    },
  ]
  const result = GetTitleBarButtonsVirtualDom.getTitleBarButtonsVirtualDom(true, buttons)
  expect(result).toHaveLength(7)
  expect(result[0]).toStrictEqual({
    childCount: 3,
    className: 'Viewlet TitleBarButtons',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Minimize',
    childCount: 1,
    className: 'TitleBarButton TitleBarButtonMinimize',
    name: 'Minimize',
    onClick: DomEventListenerFunctions.HandleClickMinimize,
    type: VirtualDomElements.Button,
  })
  expect(result[3]).toStrictEqual({
    ariaLabel: 'Maximize',
    childCount: 1,
    className: 'TitleBarButton TitleBarButtonToggleMaximize',
    name: 'ToggleMaximize',
    onClick: DomEventListenerFunctions.HandleClickToggleMaximize,
    type: VirtualDomElements.Button,
  })
  expect(result[5]).toStrictEqual({
    ariaLabel: 'Close',
    childCount: 1,
    className: 'TitleBarButton TitleBarButtonClose',
    name: 'Close',
    onClick: DomEventListenerFunctions.HandleClickClose,
    type: VirtualDomElements.Button,
  })
})

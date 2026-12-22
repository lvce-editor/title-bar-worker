import { expect, test } from '@jest/globals'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as RenderEventListeners from '../src/parts/RenderEventListeners/RenderEventListeners.ts'

test('renderEventListeners - should return an array of event listeners', () => {
  const result = RenderEventListeners.renderEventListeners()
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('renderEventListeners - should return listeners with name and params', () => {
  const result = RenderEventListeners.renderEventListeners()
  for (const listener of result) {
    expect(listener).toHaveProperty('name')
    expect(listener).toHaveProperty('params')
    expect(typeof listener.name).toBe('number')
    expect(Array.isArray(listener.params)).toBe(true)
  }
})

test('renderEventListeners - should have correct structure for HandleClickMinimize', () => {
  const result = RenderEventListeners.renderEventListeners()
  const minimizeListener = result.find((l) => l.name === DomEventListenerFunctions.HandleClickMinimize)
  expect(minimizeListener).toBeDefined()
  expect(minimizeListener?.params).toStrictEqual(['handleClickMinimize'])
})

test('renderEventListeners - should have correct structure for HandleContextMenu', () => {
  const result = RenderEventListeners.renderEventListeners()
  const contextMenuListener = result.find((l) => l.name === DomEventListenerFunctions.HandleContextMenu)
  expect(contextMenuListener).toBeDefined()
  expect(contextMenuListener?.params.length).toBe(4)
  expect(contextMenuListener?.params[0]).toBe('handleContextMenu')
  expect(contextMenuListener?.preventDefault).toBe(true)
})

test('renderEventListeners - should have correct structure for HandleTitleBarContextMenu', () => {
  const result = RenderEventListeners.renderEventListeners()
  const contextMenuListener = result.find((l) => l.name === DomEventListenerFunctions.HandleTitleBarContextMenu)
  expect(contextMenuListener).toBeDefined()
  expect(contextMenuListener?.params).toStrictEqual(['handleTitleBarContextMenu'])
  expect(contextMenuListener?.preventDefault).toBe(true)
})

test('renderEventListeners - should register command center click and keyboard listeners', () => {
  const result = RenderEventListeners.renderEventListeners()
  const clickListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleCommandCenterClick)
  const keyDownListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleCommandCenterKeyDown)

  expect(clickListener?.params).toStrictEqual(['handleCommandCenterClick'])
  expect(keyDownListener?.params).toStrictEqual(['handleCommandCenterKeyDown', 'event.key'])
})

test('renderEventListeners - should return the same result on multiple calls', () => {
  const result1 = RenderEventListeners.renderEventListeners()
  const result2 = RenderEventListeners.renderEventListeners()
  expect(result1).toStrictEqual(result2)
})

test('menu clicks use the named target instead of viewport coordinates', () => {
  const listener = RenderEventListeners.renderEventListeners().find((item) => item.name === DomEventListenerFunctions.HandleClick)
  expect(listener?.params).toStrictEqual(['handleClickByName', 'event.button', 'event.target.name'])
})

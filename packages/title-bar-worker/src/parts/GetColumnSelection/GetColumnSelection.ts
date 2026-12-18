import { RendererWorker } from '@lvce-editor/rpc-registry'

export const isColumnSelectionEnabled = (value: unknown): boolean => {
  return value === true || value === 'true'
}

export const getColumnSelection = async (): Promise<boolean> => {
  try {
    const value = await RendererWorker.getPreference('editor.columnSelection')
    return isColumnSelectionEnabled(value)
  } catch {
    return false
  }
}

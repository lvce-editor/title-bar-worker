import * as Protocol from '../Protocol/Protocol.ts'

export const getPath = (uri: string): string => {
  if (uri.startsWith(Protocol.File)) {
    const path = uri.slice(Protocol.File.length)
    try {
      return decodeURIComponent(path)
    } catch {
      return path
    }
  }
  return uri
}

import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { brotliDecompressSync } from 'node:zlib'
import tar from 'tar-fs'
import { root } from './root.ts'

const tmp = join(root, '.tmp')
const archive = join(tmp, 'chat-view-2-v1.32.1.tar.br')
const checksum = '5c14497b53fe5ac4dbcc344e9cd8a5cdf9f30fb773e234854dbbf9c6d1325f82'
const url = 'https://github.com/lvce-editor/chat-view-2/releases/download/v1.32.1/chat-view-2-v1.32.1.tar.br'

const readCachedArchive = async (): Promise<Buffer | undefined> => {
  try {
    return await readFile(archive)
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return undefined
    }
    throw error
  }
}

const downloadArchive = async (): Promise<Buffer> => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to download Chat test prerequisite: ${response.status}`)
  }
  return Buffer.from(await response.arrayBuffer())
}

// Match the application's pinned builtin instead of testing an unavailable extension view.
// The e2e server links the extracted folder with --link, and the static export includes it.
export const prepareChatExtension = async (): Promise<void> => {
  await mkdir(tmp, { recursive: true })
  const bytes = (await readCachedArchive()) || (await downloadArchive())
  if (createHash('sha256').update(bytes).digest('hex') !== checksum) {
    throw new Error('Chat test prerequisite checksum mismatch')
  }
  await writeFile(archive, bytes)
  const target = join(tmp, 'chat-view-2')
  await mkdir(target, { recursive: true })
  await pipeline(Readable.from([brotliDecompressSync(bytes)]), tar.extract(target))
}

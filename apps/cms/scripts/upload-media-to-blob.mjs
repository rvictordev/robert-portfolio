// Uploads every file in ./media to Vercel Blob, under the same filename, which is where the
// Payload Vercel Blob plugin looks for it (no prefix is set). Safe to run again: existing
// files are overwritten with the same bytes.
//
// Usage (from apps/cms):
//   BLOB_READ_WRITE_TOKEN='vercel_blob_rw_…' node scripts/upload-media-to-blob.mjs
//
// Copy the token from Vercel: Storage → your Blob store → .env.local tab.
import { put } from '@vercel/blob'
import { openAsBlob } from 'node:fs'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const token = process.env.BLOB_READ_WRITE_TOKEN
if (!token) {
  console.error('Set BLOB_READ_WRITE_TOKEN (from the Vercel Blob store).')
  process.exit(1)
}

const types = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
}

const dir = path.resolve('media')
const files = (await readdir(dir)).filter((f) => !f.startsWith('.'))
console.log(`Uploading ${files.length} files from ${dir}…`)

let done = 0
for (const file of files) {
  const contentType = types[path.extname(file).toLowerCase()] ?? 'application/octet-stream'
  const { url } = await put(file, await openAsBlob(path.join(dir, file)), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType,
    token,
  })
  done += 1
  console.log(`${String(done).padStart(2)}/${files.length}  ${file}  →  ${url}`)
}
console.log('All files uploaded.')

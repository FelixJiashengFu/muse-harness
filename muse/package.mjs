/** Use the pinned JS entry even when the user's pnpm executable is a native launcher. */
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { join, resolve } from 'node:path'
import { once } from 'node:events'

const target = { win32: 'win', linux: 'linux', darwin: 'mac' }[process.platform] + '-' + process.arch
const root = resolve(import.meta.dirname, '..')
const cmd = join(root, 'node_modules', 'pnpm', 'bin', 'pnpm.mjs')
const child = spawn(
  process.execPath,
  [cmd, '--dir', 'apps/desktop', 'run', 'package', target, '--unsigned', '--dir'],
  {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  },
)
function print(s) {
  const sanitized = s
    .replace(/https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])[^\s]+/g, '[local host]')
    .replace(/([?&]token=)[^&\s]+/gi, '$1[private]')
  if (!/^(?:lib|node_modules|src|docs|assets|locale|public|dist|dist-node|tests|\.agents)\//.test(s))
    console.log(sanitized)
}
for (const stream of [child.stdout, child.stderr]) createInterface({ input: stream }).on('line', print)
const [code] = await once(child, 'close')
if (code !== 0) process.exit(code ?? 1)
await import('./archive.mjs')

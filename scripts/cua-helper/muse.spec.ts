import { describe, expect, it } from 'vitest'
import { mkdtempSync, rmSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stageMuseComputerUse, verifyMuseComputerUse } from './muse.ts'
import { cuaLipoArguments } from './payload.ts'

describe('Muse desktop Computer Use packaging', () => {
  it.each([['arm64', 'arm64'], ['x64', 'x86_64']] as const)('puts the %s binary before the variable-length architecture list', (arch, cpu) => {
    const file = '/tmp/Muse Computer Use.app/Contents/MacOS/dsh-cua-native'
    expect(cuaLipoArguments(file, arch)).toEqual([file, '-verify_arch', cpu])
  })

  it('fails before compilation when the installed provider is missing', () => {
    const root = mkdtempSync(join(tmpdir(), 'muse-helper-test-'))
    try {
      expect(() => stageMuseComputerUse(root, 'arm64')).toThrow(/provider missing/)
    } finally { rmSync(root, { recursive: true, force: true }) }
  })
  it.each(['arm64', 'x64'] as const)('rejects a missing or incomplete unpacked %s helper', (arch) => {
    const root = mkdtempSync(join(tmpdir(), 'muse-helper-test-'))
    try {
      const folder = join(root, 'node_modules/@deepseek-ai/dsh-cua-macos/native/bin', `darwin-${arch}`)
      mkdirSync(folder, { recursive: true })
      expect(() => verifyMuseComputerUse(root, arch)).toThrow(/missing its application receipt/)
      writeFileSync(join(folder, 'current.json'), '{"bundle":"../invalid"}')
      expect(() => verifyMuseComputerUse(root, arch)).toThrow()
      writeFileSync(join(folder, 'current.json'), JSON.stringify({ bundle: 'b'.repeat(64) }))
      expect(() => verifyMuseComputerUse(root, arch)).toThrow()
    } finally { rmSync(root, { recursive: true, force: true }) }
  })
})

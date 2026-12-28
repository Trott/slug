// Only run in Node.js.
if (typeof window === 'undefined') {
  const { describe, it } = await import('node:test')
  const assert = (await import('node:assert/strict')).default
  const { spawnSync } = await import('node:child_process')
  const { fileURLToPath } = await import('node:url')
  const { readFileSync } = await import('node:fs')
  const manifest = new URL('../package.json', import.meta.url)
  const { bin } = JSON.parse(readFileSync(manifest, 'utf8'))
  const cli = fileURLToPath(new URL(bin.slug, manifest))

  describe('CLI', function () {
    it('prints the slug of a single argument containing spaces and accents', function () {
      const result = spawnSync(process.execPath, [cli, 'Café au lait'], { encoding: 'utf8' })
      assert.equal(result.status, 0)
      assert.equal(result.stdout, 'cafe-au-lait\n')
    })

    it('prints usage and exits with an error when the argument is missing', function () {
      const result = spawnSync(process.execPath, [cli], { encoding: 'utf8' })
      assert.equal(result.status, 1)
      assert.equal(result.stdout, 'Usage: slug <string>\n')
    })
  })
}

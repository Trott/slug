import { execFileSync, spawnSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'

function readJson (path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function isPublished (name, version) {
  const result = spawnSync('npm', ['view', `${name}@${version}`, 'version'], { encoding: 'utf8' })
  if (result.error) throw result.error
  if (result.status === 0) return true
  if (/E404/.test(result.stderr)) return false
  throw new Error(result.stderr || `npm view failed for ${name}@${version}`)
}

const version = readJson('package.json').version
const lock = readJson('package-lock.json')
const locales = readdirSync('packages').filter(name => name.startsWith('slug-')).sort()
const packages = [{ name: 'slug', version, workspace: null }]

if (lock.version !== version || lock.packages[''].version !== version) {
  throw new Error('Root package and lockfile versions differ')
}

for (const dir of locales) {
  const manifest = readJson(`packages/${dir}/package.json`)
  if (manifest.name !== `@slug-locales/${dir.slice(5)}` || manifest.version !== version ||
      lock.packages[`packages/${dir}`]?.version !== version) {
    throw new Error(`Version or name mismatch in packages/${dir}`)
  }
  packages.push({ name: manifest.name, version, workspace: manifest.name })
}

const tag = version.includes('-') ? 'beta' : 'latest'
for (const pkg of packages) {
  if (isPublished(pkg.name, version)) continue
  const args = ['publish', '--tag', tag]
  if (pkg.workspace) args.push(`--workspace=${pkg.workspace}`, '--access=public')
  if (!process.env.NODE_AUTH_TOKEN) args.push('--provenance')
  execFileSync('npm', args, { stdio: 'inherit' })
}

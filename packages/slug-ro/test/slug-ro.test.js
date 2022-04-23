import slug from '../../../slug.js'
import locale from '../slug-ro.js'
import { assert } from '@esm-bundle/chai'

const { describe, it, beforeEach } = globalThis.describe
  ? globalThis
  : await import('node:test')

describe('slug', function () {
  beforeEach(function () {
    slug.reset()
    slug.extend({ ...locale.charmap, ...locale.multicharmap })
  })

  it('should replace romanian chars', function () {
    const charMap = {
      ț: 't',
      Ț: 'T',
      ţ: 't',
      Ţ: 'T',
      ș: 's',
      Ș: 'S',
      ă: 'a',
      Ă: 'A'
    }
    for (const char in charMap) {
      const replacement = charMap[char]
      assert.strictEqual(slug('foo ' + char + ' bar baz'), 'foo-' + replacement.toLowerCase() + '-bar-baz', 'replacing \'' + char + '\'')
    }
  })
})

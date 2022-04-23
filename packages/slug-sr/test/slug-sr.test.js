import slug from '../../../slug.js'
import locale from '../slug-sr.js'
import { assert } from '@esm-bundle/chai'

const { describe, it, beforeEach } = globalThis.describe
  ? globalThis
  : await import('node:test')

describe('slug', function () {
  beforeEach(function () {
    slug.reset()
    slug.extend({ ...locale.charmap, ...locale.multicharmap })
  })

  it('should replace serbian chars if locale provided', function () {
    const charMap = { ђ: 'dj', ј: 'j', љ: 'lj', њ: 'nj', ћ: 'c', џ: 'dz', đ: 'dj', Ђ: 'Dj', Ј: 'j', Љ: 'Lj', Њ: 'Nj', Ћ: 'C', Џ: 'Dz', Đ: 'Dj', ǉ: 'lj', ǋ: 'NJ', ǈ: 'LJ' }
    for (const char in charMap) {
      const replacement = charMap[char]
      assert.strictEqual(slug('foo ' + char + ' bar baz'), 'foo-' + replacement.toLowerCase() + '-bar-baz', 'replacing \'' + char + '\'')
    }
  })
})

import slug from '../../../slug.js'
import locale from '../slug-is.js'
import { assert } from '@esm-bundle/chai'

const { describe, it, beforeEach } = globalThis.describe
  ? globalThis
  : await import('node:test')

describe('slug', function () {
  beforeEach(function () {
    slug.reset()
    slug.extend({ ...locale.charmap, ...locale.multicharmap })
  })

  it('should replace french characters', function () {
    const charMap = {
      Á: 'A',
      á: 'a',
      Ð: 'D',
      ð: 'd',
      É: 'E',
      é: 'e',
      Í: 'I',
      í: 'i',
      Ó: 'O',
      ó: 'o',
      Ú: 'U',
      ú: 'u',
      Ý: 'Y',
      ý: 'y',
      Þ: 'Th',
      þ: 'th',
      Æ: 'Ae',
      æ: 'ae',
      Ö: 'O',
      ö: 'o'
    }
    for (const char in charMap) {
      const replacement = charMap[char]
      assert.strictEqual(slug('foo' + char + ' bar baz'), 'foo' + replacement.toLowerCase() + '-bar-baz', 'replacing \'' + char + '\'')
    }
  })
})

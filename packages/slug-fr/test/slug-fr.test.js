import slug from '../../../slug.js'
import locale from '../slug-fr.js'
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
      À: 'A',
      à: 'a',
      Â: 'A',
      â: 'a',
      Æ: 'Ae',
      æ: 'ae',
      Ç: 'C',
      ç: 'c',
      É: 'E',
      é: 'e',
      È: 'E',
      è: 'e',
      Ê: 'E',
      ê: 'e',
      Ë: 'E',
      ë: 'e',
      Î: 'I',
      î: 'i',
      Ï: 'I',
      ï: 'i',
      Ô: 'O',
      ô: 'o',
      Œ: 'Oe',
      œ: 'oe',
      Ù: 'U',
      ù: 'u',
      Û: 'U',
      û: 'u',
      Ü: 'U',
      ü: 'u',
      Ÿ: 'Y',
      ÿ: 'y'
    }
    for (const char in charMap) {
      const replacement = charMap[char]
      assert.strictEqual(slug('foo' + char + ' bar baz'), 'foo' + replacement.toLowerCase() + '-bar-baz', 'replacing \'' + char + '\'')
    }
  })
})

import slug from '../../../slug.js'
import locale from '../slug-fa.js'
import { assert } from '@esm-bundle/chai'

const { describe, it, beforeEach } = globalThis.describe
  ? globalThis
  : await import('node:test')

describe('slug', function () {
  beforeEach(function () {
    slug.reset()
    slug.extend({ ...locale.charmap, ...locale.multicharmap })
  })

  it('should replace persian characters', function () {
    assert.strictEqual(slug('مرحبا بك'), 'mrhba-bk')
    const charMap = {
      أ: 'a',
      إ: 'i',
      ب: 'b',
      ت: 't',
      ث: 'th',
      ج: 'g',
      ح: 'h',
      خ: 'kh',
      د: 'd',
      ذ: 'th',
      ر: 'r',
      ز: 'z',
      س: 's',
      ش: 'sh',
      ص: 's',
      ض: 'd',
      ط: 't',
      ظ: 'th',
      ع: 'aa',
      غ: 'gh',
      ف: 'f',
      ق: 'k',
      ك: 'k',
      ل: 'l',
      م: 'm',
      ن: 'n',
      ه: 'h',
      و: 'o',
      ي: 'y',
      ء: 'aa',
      ة: 'a',
      آ: 'a',
      ا: 'a',
      پ: 'p',
      ژ: 'zh',
      گ: 'g',
      چ: 'ch',
      ک: 'k',
      ی: 'i'
    }
    for (const char in charMap) {
      const replacement = charMap[char]
      assert.strictEqual(slug('foo' + char + ' bar baz'), 'foo' + replacement.toLowerCase() + '-bar-baz', 'replacing \'' + char + '\'')
    }
  })
})

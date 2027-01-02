import slug from '../../../slug.js'
import locale from '../slug-uk.js'
import { assert } from '@esm-bundle/chai'

const { describe, it, beforeEach } = globalThis.describe
  ? globalThis
  : await import('node:test')

describe('slug', function () {
  beforeEach(function () {
    slug.reset()
    slug.extend({ ...locale.charmap, ...locale.multicharmap })
  })

  it('should replace ukrainian chars', function () {
    const charMap = {
      а: 'a',
      б: 'b',
      в: 'v',
      д: 'd',
      е: 'e',
      ж: 'zh',
      з: 'z',
      к: 'k',
      л: 'l',
      м: 'm',
      н: 'n',
      о: 'o',
      п: 'p',
      р: 'r',
      с: 's',
      т: 't',
      у: 'u',
      ф: 'f',
      ч: 'ch',
      ш: 'sh',
      ь: '',
      ю: 'yu',
      я: 'ya',
      А: 'A',
      Б: 'B',
      В: 'V',
      Д: 'D',
      Е: 'E',
      Ж: 'Zh',
      З: 'Z',
      К: 'K',
      Л: 'L',
      М: 'M',
      Н: 'N',
      О: 'O',
      П: 'P',
      Р: 'R',
      С: 'S',
      Т: 'T',
      У: 'U',
      Ф: 'F',
      Ч: 'Ch',
      Ш: 'Sh',
      Ь: '',
      Ю: 'Yu',
      Я: 'Ya',
      Є: 'Ye',
      І: 'I',
      Ї: 'Yi',
      Ґ: 'G',
      є: 'ye',
      і: 'i',
      ї: 'yi',
      ґ: 'g',
      И: 'Y',
      и: 'y',
      Й: 'Y',
      й: 'y',
      Ц: 'Ts',
      ц: 'ts',
      Х: 'Kh',
      х: 'kh',
      Щ: 'Shch',
      щ: 'shch',
      Г: 'H',
      г: 'h'
    }
    for (const char in charMap) {
      const replacement = charMap[char]
      let expected = 'foo-' + replacement.toLowerCase() + '-bar-baz'
      if (!replacement) { expected = 'foo-bar-baz' }
      assert.strictEqual(slug('foo ' + char + ' bar baz'), expected, 'replacing \'' + char + '\'')
    }
  })
})

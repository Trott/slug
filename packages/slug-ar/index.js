import slug from 'slug'
import locale from './slug-ar.js'

const mappings = { ...locale.charmap, ...locale.multicharmap }
if (slug.registerLocale) {
  slug.registerLocale(mappings)
} else {
  slug.extend(mappings)
}

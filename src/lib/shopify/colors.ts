import type { CSSProperties } from 'react'
import type { ColorOption } from './types'

// Fallback when a color value has no swatch set in Shopify admin.
// Keyed by lowercase value name. Matches the site's palette where it can.
export const COLOR_HEX: Record<string, string> = {
  kraft: '#B8895A',
  natural: '#B8895A',
  brown: '#B8895A',
  white: '#F4F4F1',
  black: '#1A1818',
  mint: '#73D8C9',
  green: '#73D8C9',
  yellow: '#F2D461',
  blue: '#56B4E5',
  grey: '#6F6B66',
  gray: '#6F6B66',
}

/** CSS background for a swatch: image, hex, fallback map, or a neutral grey. */
export function getSwatchStyle(color: Pick<ColorOption, 'name' | 'hex' | 'imageUrl'>): CSSProperties {
  if (color.imageUrl) return { backgroundImage: `url(${color.imageUrl})`, backgroundSize: 'cover' }
  return { backgroundColor: color.hex ?? COLOR_HEX[color.name.toLowerCase()] ?? '#EAE9E4' }
}

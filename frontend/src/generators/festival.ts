import type { Rng } from './patterns'
import type { DecorationType, TitlePosition } from '../types'

export function generateDecorations(
  w: number, h: number,
  types: DecorationType[],
  palette: string[],
  rng: Rng,
  density: number
): string {
  if (types.length === 0) return ''
  let result = ''
  for (const t of types) {
    const baseCount = Math.floor(6 + density * 18)
    switch (t) {
      case 'lanterns': result += generateLanterns(w, h, palette, rng, baseCount); break
      case 'stars': result += generateStars(w, h, palette, rng, Math.floor(baseCount * 2.5)); break
      case 'snowflakes': result += generateSnowflakes(w, h, palette, rng, Math.floor(baseCount * 1.8)); break
      case 'fireworks': result += generateFireworks(w, h, palette, rng, baseCount); break
      case 'ribbons': result += generateRibbons(w, h, palette, rng, baseCount); break
      case 'balloons': result += generateBalloons(w, h, palette, rng, baseCount); break
    }
  }
  return result
}

function generateLanterns(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const cx = rng() * w
    const cy = 30 + rng() * (h * 0.35)
    const size = 20 + rng() * 28
    const color = palette[Math.floor(rng() * palette.length)]
    const darkColor = palette[(Math.floor(rng() * palette.length) + 1) % palette.length]
    const swing = (rng() - 0.5) * 10
    const ropeLen = 10 + rng() * 30
    s += `<line x1="${cx.toFixed(1)}" y1="0" x2="${cx.toFixed(1)}" y2="${cy - size + ropeLen}" stroke="#aaaaaa" stroke-width="1" opacity="0.6"/>`
    s += `<g transform="translate(${(cx + swing).toFixed(1)}, ${cy.toFixed(1)})">`
    s += `<ellipse cx="0" cy="0" rx="${(size * 0.45).toFixed(1)}" ry="${(size * 0.55).toFixed(1)}" fill="${color}" opacity="0.92"/>`
    s += `<rect x="${(-size * 0.15).toFixed(1)}" y="${(-size * 0.7).toFixed(1)}" width="${(size * 0.3).toFixed(1)}" height="${(size * 0.12).toFixed(1)}" fill="${darkColor}"/>`
    s += `<rect x="${(-size * 0.15).toFixed(1)}" y="${(size * 0.58).toFixed(1)}" width="${(size * 0.3).toFixed(1)}" height="${(size * 0.12).toFixed(1)}" fill="${darkColor}"/>`
    s += `<line x1="0" y1="${(size * 0.7).toFixed(1)}" x2="0" y2="${(size * 0.95).toFixed(1)}" stroke="${darkColor}" stroke-width="2"/>`
    s += `<ellipse cx="0" cy="${(size * 0.98).toFixed(1)}" rx="${(size * 0.12).toFixed(1)}" ry="${(size * 0.06).toFixed(1)}" fill="${darkColor}"/>`
    s += `</g>`
  }
  return s
}

function generateStars(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const cx = rng() * w
    const cy = rng() * h
    const size = 4 + rng() * 14
    const color = palette[Math.floor(rng() * palette.length)]
    const opacity = 0.4 + rng() * 0.6
    const spikes = 5
    const outer = size
    const inner = size * 0.4
    let d = ''
    for (let j = 0; j < spikes * 2; j++) {
      const r = j % 2 === 0 ? outer : inner
      const a = (j / (spikes * 2)) * Math.PI * 2 - Math.PI / 2
      const x = cx + Math.cos(a) * r
      const y = cy + Math.sin(a) * r
      d += (j === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1)
    }
    d += 'Z'
    s += `<path d="${d}" fill="${color}" opacity="${opacity.toFixed(2)}"/>`
  }
  return s
}

function generateSnowflakes(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const cx = rng() * w
    const cy = rng() * h
    const size = 6 + rng() * 16
    const color = palette[Math.floor(rng() * palette.length)]
    const opacity = 0.35 + rng() * 0.55
    const arms = 6
    let armsSvg = ''
    for (let a = 0; a < arms; a++) {
      const angle = (a / arms) * Math.PI * 2
      const x2 = cx + Math.cos(angle) * size
      const y2 = cy + Math.sin(angle) * size
      armsSvg += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="1.5"/>`
      const mx = cx + Math.cos(angle) * size * 0.6
      const my = cy + Math.sin(angle) * size * 0.6
      const perp = angle + Math.PI / 2
      const branchLen = size * 0.3
      armsSvg += `<line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${(mx + Math.cos(perp) * branchLen).toFixed(1)}" y2="${(my + Math.sin(perp) * branchLen).toFixed(1)}" stroke="${color}" stroke-width="1"/>`
      armsSvg += `<line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${(mx - Math.cos(perp) * branchLen).toFixed(1)}" y2="${(my - Math.sin(perp) * branchLen).toFixed(1)}" stroke="${color}" stroke-width="1"/>`
    }
    s += `<g opacity="${opacity.toFixed(2)}">${armsSvg}</g>`
  }
  return s
}

function generateFireworks(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const cx = 60 + rng() * (w - 120)
    const cy = 60 + rng() * (h * 0.45)
    const color = palette[Math.floor(rng() * palette.length)]
    const color2 = palette[(Math.floor(rng() * palette.length) + 2) % palette.length]
    const rays = 18 + Math.floor(rng() * 14)
    const r = 40 + rng() * 70
    let raysSvg = ''
    for (let j = 0; j < rays; j++) {
      const a = (j / rays) * Math.PI * 2
      const len = r * (0.6 + rng() * 0.4)
      const x2 = cx + Math.cos(a) * len
      const y2 = cy + Math.sin(a) * len
      const c = j % 2 === 0 ? color : color2
      raysSvg += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="2" opacity="${(0.6 + rng() * 0.4).toFixed(2)}"/>`
      raysSvg += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.5" fill="${c}" opacity="0.85"/>`
    }
    s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${color}" opacity="0.9"/>`
    s += raysSvg
  }
  return s
}

function generateRibbons(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const startX = rng() * w
    const startY = -20
    const color = palette[Math.floor(rng() * palette.length)]
    const color2 = palette[(Math.floor(rng() * palette.length) + 1) % palette.length]
    const len = h * (0.6 + rng() * 0.5)
    const width = 10 + rng() * 18
    const amplitude = 20 + rng() * 40
    const freq = 0.008 + rng() * 0.012
    let d1 = `M${startX.toFixed(1)},${startY}`
    let d2 = ''
    const step = 6
    for (let y = startY; y <= startY + len; y += step) {
      const offset = Math.sin((y - startY) * freq) * amplitude
      const x1 = startX + offset
      const x2 = startX + offset + width
      d1 += ` L${x1.toFixed(1)},${y.toFixed(1)}`
      d2 = ` L${x2.toFixed(1)},${y.toFixed(1)}` + d2
    }
    s += `<path d="${d1}${d2} Z" fill="${color}" opacity="${(0.55 + rng() * 0.3).toFixed(2)}"/>`
    s += `<path d="${d1} L${(startX + width / 2).toFixed(1)},${(startY + len).toFixed(1)}" fill="none" stroke="${color2}" stroke-width="1" opacity="0.5"/>`
  }
  return s
}

function generateBalloons(w: number, h: number, palette: string[], rng: Rng, count: number): string {
  let s = ''
  for (let i = 0; i < count; i++) {
    const cx = 40 + rng() * (w - 80)
    const cy = 60 + rng() * (h * 0.55)
    const size = 22 + rng() * 26
    const color = palette[Math.floor(rng() * palette.length)]
    const highlight = palette[(Math.floor(rng() * palette.length) + 1) % palette.length]
    const stringLen = 40 + rng() * 80
    s += `<line x1="${cx.toFixed(1)}" y1="${(cy + size).toFixed(1)}" x2="${(cx + (rng() - 0.5) * 20).toFixed(1)}" y2="${(cy + size + stringLen).toFixed(1)}" stroke="#cccccc" stroke-width="1" opacity="0.7"/>`
    s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(size * 0.8).toFixed(1)}" ry="${size.toFixed(1)}" fill="${color}" opacity="0.9"/>`
    s += `<ellipse cx="${(cx - size * 0.25).toFixed(1)}" cy="${(cy - size * 0.35).toFixed(1)}" rx="${(size * 0.15).toFixed(1)}" ry="${(size * 0.22).toFixed(1)}" fill="${highlight}" opacity="0.55"/>`
    s += `<polygon points="${(cx - size * 0.12).toFixed(1)},${(cy + size).toFixed(1)} ${(cx + size * 0.12).toFixed(1)},${(cy + size).toFixed(1)} ${cx.toFixed(1)},${(cy + size + size * 0.15).toFixed(1)}" fill="${color}" opacity="0.9"/>`
  }
  return s
}

export function generateFestivalTitle(
  w: number, h: number,
  title: string, subtitle: string,
  position: TitlePosition,
  titleSize: number, subtitleSize: number,
  palette: string[]
): string {
  if (!title && !subtitle) return ''
  const titleColor = palette[0]
  const subtitleColor = palette[palette.length - 1]
  const strokeColor = palette[palette.length >= 3 ? 2 : Math.floor(palette.length / 2)]

  let cy: number, anchorY: string
  switch (position) {
    case 'top':
      cy = h * 0.15
      anchorY = 'start'
      break
    case 'center':
      cy = h * 0.5
      anchorY = 'middle'
      break
    case 'bottom':
      cy = h * 0.85
      anchorY = 'end'
      break
  }

  let s = `<g font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif" text-anchor="middle" dominant-baseline="${anchorY}">`

  if (title) {
    s += `<text x="${(w / 2).toFixed(1)}" y="${cy.toFixed(1)}" font-size="${titleSize}" font-weight="900" fill="${titleColor}" stroke="${strokeColor}" stroke-width="3" stroke-linejoin="round" style="paint-order: stroke fill;">${escapeXml(title)}</text>`
  }

  if (subtitle) {
    const subY = position === 'bottom' ? cy - titleSize * 0.9 : (title ? cy + titleSize * 0.9 : cy)
    s += `<text x="${(w / 2).toFixed(1)}" y="${subY.toFixed(1)}" font-size="${subtitleSize}" font-weight="600" fill="${subtitleColor}" letter-spacing="4" style="text-transform: uppercase;">${escapeXml(subtitle)}</text>`
  }

  s += '</g>'
  return s
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

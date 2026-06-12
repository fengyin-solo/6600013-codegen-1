import { create } from 'zustand'
import type { DesignParams, PatternType, DecorationType, TitlePosition } from '../types'
import { THEMES } from '../themes/palettes'

interface DesignStore extends DesignParams {
  svgContent: string
  setParam: <K extends keyof DesignParams>(key: K, value: DesignParams[K]) => void
  setPattern: (p: PatternType) => void
  setTheme: (id: string) => void
  randomSeed: () => void
  setSvgContent: (s: string) => void
  exportSvg: () => void
  exportPng: () => void
  toggleFestival: () => void
  setFestivalTitle: (title: string) => void
  setFestivalSubtitle: (subtitle: string) => void
  setFestivalTitlePosition: (pos: TitlePosition) => void
  setFestivalTitleFontSize: (size: number) => void
  setFestivalSubtitleFontSize: (size: number) => void
  toggleDecoration: (d: DecorationType) => void
  setDecorationDensity: (density: number) => void
}

export const useDesignStore = create<DesignStore>((set, get) => ({
  pattern: 'spiral',
  seed: 42,
  iterations: 200,
  scale: 1.0,
  rotation: 0,
  strokeWidth: 1.5,
  opacity: 0.8,
  bgColor: '#030712',
  palette: THEMES[0].colors,
  width: 800,
  height: 1000,
  festival: {
    enabled: false,
    title: '新年快乐',
    subtitle: 'HAPPY NEW YEAR',
    titlePosition: 'center',
    titleFontSize: 72,
    subtitleFontSize: 28,
    decorations: ['lanterns'],
    decorationDensity: 0.5,
  },
  svgContent: '',
  setParam: (key, value) => set({ [key]: value } as any),
  setPattern: (p) => set({ pattern: p }),
  setTheme: (id) => {
    const theme = THEMES.find(t => t.id === id)
    if (theme) set({ palette: theme.colors })
  },
  randomSeed: () => set({ seed: Math.floor(Math.random() * 99999) }),
  setSvgContent: (s) => set({ svgContent: s }),
  toggleFestival: () => set({ festival: { ...get().festival, enabled: !get().festival.enabled } }),
  setFestivalTitle: (title) => set({ festival: { ...get().festival, title } }),
  setFestivalSubtitle: (subtitle) => set({ festival: { ...get().festival, subtitle } }),
  setFestivalTitlePosition: (pos) => set({ festival: { ...get().festival, titlePosition: pos } }),
  setFestivalTitleFontSize: (size) => set({ festival: { ...get().festival, titleFontSize: size } }),
  setFestivalSubtitleFontSize: (size) => set({ festival: { ...get().festival, subtitleFontSize: size } }),
  toggleDecoration: (d) => {
    const { decorations } = get().festival
    const has = decorations.includes(d)
    set({
      festival: {
        ...get().festival,
        decorations: has ? decorations.filter(x => x !== d) : [...decorations, d]
      }
    })
  },
  setDecorationDensity: (density) => set({ festival: { ...get().festival, decorationDensity: density } }),
  exportSvg: () => {
    const { svgContent } = get()
    const blob = new Blob([svgContent], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = `art-${get().seed}.svg`; a.click()
    URL.revokeObjectURL(url)
  },
  exportPng: () => {
    const { svgContent, width, height } = get()
    const canvas = document.createElement('canvas')
    canvas.width = width; canvas.height = height
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(svgBlob)
    img.onload = () => {
      ctx.drawImage(img, 0, 0)
      URL.revokeObjectURL(url)
      canvas.toBlob(blob => {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob!)
        a.download = `art-${get().seed}.png`; a.click()
      })
    }
    img.src = url
  },
}))

export type PatternType = 'spiral' | 'fractal' | 'wave' | 'circles' | 'voronoi' | 'noise'

export type DecorationType = 'lanterns' | 'stars' | 'snowflakes' | 'fireworks' | 'ribbons' | 'balloons'

export type TitlePosition = 'top' | 'center' | 'bottom'

export interface FestivalConfig {
  enabled: boolean
  title: string
  subtitle: string
  titlePosition: TitlePosition
  titleFontSize: number
  subtitleFontSize: number
  decorations: DecorationType[]
  decorationDensity: number
}

export interface DesignParams {
  pattern: PatternType
  seed: number
  iterations: number
  scale: number
  rotation: number
  strokeWidth: number
  opacity: number
  bgColor: string
  palette: string[]
  width: number
  height: number
  festival: FestivalConfig
}

export interface ColorTheme {
  id: string
  name: string
  colors: string[]
}

import { useDesignStore } from '../store/design'
import { THEMES } from '../themes/palettes'
import type { PatternType, DecorationType, TitlePosition } from '../types'

const PATTERNS: { value: PatternType; label: string }[] = [
  { value: 'spiral',  label: '🌀 螺旋' },
  { value: 'fractal', label: '🌳 分形树' },
  { value: 'wave',    label: '🌊 波浪' },
  { value: 'circles', label: '⭕ 圆环' },
  { value: 'noise',   label: '🎲 噪声场' },
]

const DECORATIONS: { value: DecorationType; label: string }[] = [
  { value: 'lanterns',   label: '🏮 灯笼' },
  { value: 'stars',      label: '⭐ 星星' },
  { value: 'snowflakes', label: '❄️ 雪花' },
  { value: 'fireworks',  label: '🎆 烟花' },
  { value: 'ribbons',    label: '🎀 彩带' },
  { value: 'balloons',   label: '🎈 气球' },
]

const POSITIONS: { value: TitlePosition; label: string }[] = [
  { value: 'top',    label: '顶部' },
  { value: 'center', label: '居中' },
  { value: 'bottom', label: '底部' },
]

export default function Sidebar() {
  const store = useDesignStore()
  const f = store.festival

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 p-4 overflow-y-auto flex flex-col gap-4">
      <h2 className="text-lg font-bold">🎨 SVG 海报设计器</h2>

      {/* Pattern */}
      <div>
        <label className="text-xs text-gray-400 block mb-1">图案类型</label>
        <div className="grid grid-cols-2 gap-2">
          {PATTERNS.map(p => (
            <button key={p.value} onClick={() => store.setPattern(p.value)}
              className={`px-2 py-1.5 rounded text-xs font-medium ${store.pattern===p.value?'bg-indigo-600':'bg-gray-700 hover:bg-gray-600'}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div>
        <label className="text-xs text-gray-400 block mb-1">颜色主题</label>
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map(t => (
            <button key={t.id} onClick={() => store.setTheme(t.id)}
              className="flex items-center gap-1 px-2 py-1 rounded text-xs bg-gray-700 hover:bg-gray-600">
              <div className="flex">{t.colors.map((c,i) => (
                <div key={i} style={{background:c}} className="w-3 h-3 rounded-full" />
              ))}</div>
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seed */}
      <div>
        <label className="text-xs text-gray-400">种子: {store.seed}</label>
        <div className="flex gap-2 mt-1">
          <input type="range" min={0} max={99999} value={store.seed}
            onChange={e => store.setParam('seed', Number(e.target.value))} className="flex-1 accent-indigo-500" />
          <button onClick={() => store.randomSeed()} className="px-2 bg-indigo-600 rounded text-xs">🎲</button>
        </div>
      </div>

      {/* Iterations */}
      <div>
        <label className="text-xs text-gray-400">迭代数: {store.iterations}</label>
        <input type="range" min={10} max={500} step={10} value={store.iterations}
          onChange={e => store.setParam('iterations', Number(e.target.value))} className="w-full accent-purple-500" />
      </div>

      {/* Scale */}
      <div>
        <label className="text-xs text-gray-400">缩放: {store.scale.toFixed(2)}</label>
        <input type="range" min={0.1} max={3} step={0.1} value={store.scale}
          onChange={e => store.setParam('scale', Number(e.target.value))} className="w-full accent-green-500" />
      </div>

      {/* Rotation */}
      <div>
        <label className="text-xs text-gray-400">旋转: {store.rotation}°</label>
        <input type="range" min={0} max={360} step={5} value={store.rotation}
          onChange={e => store.setParam('rotation', Number(e.target.value))} className="w-full accent-yellow-500" />
      </div>

      {/* Stroke */}
      <div>
        <label className="text-xs text-gray-400">描边: {store.strokeWidth.toFixed(1)}</label>
        <input type="range" min={0.5} max={5} step={0.5} value={store.strokeWidth}
          onChange={e => store.setParam('strokeWidth', Number(e.target.value))} className="w-full accent-orange-500" />
      </div>

      {/* Opacity */}
      <div>
        <label className="text-xs text-gray-400">透明度: {store.opacity.toFixed(2)}</label>
        <input type="range" min={0.1} max={1} step={0.05} value={store.opacity}
          onChange={e => store.setParam('opacity', Number(e.target.value))} className="w-full accent-pink-500" />
      </div>

      {/* Festival Mode */}
      <div className="pt-2 border-t border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-bold">🎉 节日海报模式</label>
          <button
            onClick={() => store.toggleFestival()}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${f.enabled ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            {f.enabled ? '开启' : '关闭'}
          </button>
        </div>

        {f.enabled && (
          <div className="flex flex-col gap-3">
            {/* Title */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">主标题</label>
              <input
                type="text"
                value={f.title}
                onChange={e => store.setFestivalTitle(e.target.value)}
                placeholder="输入节日主题"
                className="w-full px-2 py-1.5 bg-gray-800 border border-gray-600 rounded text-sm outline-none focus:border-indigo-500"
              />
            </div>

            {/* Subtitle */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">副标题</label>
              <input
                type="text"
                value={f.subtitle}
                onChange={e => store.setFestivalSubtitle(e.target.value)}
                placeholder="输入副标题"
                className="w-full px-2 py-1.5 bg-gray-800 border border-gray-600 rounded text-sm outline-none focus:border-indigo-500"
              />
            </div>

            {/* Position */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">文字位置</label>
              <div className="grid grid-cols-3 gap-1">
                {POSITIONS.map(p => (
                  <button key={p.value} onClick={() => store.setFestivalTitlePosition(p.value)}
                    className={`px-2 py-1.5 rounded text-xs font-medium ${f.titlePosition===p.value?'bg-amber-600':'bg-gray-700 hover:bg-gray-600'}`}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Title Font Size */}
            <div>
              <label className="text-xs text-gray-400">标题字号: {f.titleFontSize}px</label>
              <input type="range" min={24} max={140} step={2} value={f.titleFontSize}
                onChange={e => store.setFestivalTitleFontSize(Number(e.target.value))} className="w-full accent-rose-500" />
            </div>

            {/* Subtitle Font Size */}
            <div>
              <label className="text-xs text-gray-400">副标题字号: {f.subtitleFontSize}px</label>
              <input type="range" min={12} max={60} step={2} value={f.subtitleFontSize}
                onChange={e => store.setFestivalSubtitleFontSize(Number(e.target.value))} className="w-full accent-cyan-500" />
            </div>

            {/* Decorations */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">装饰元素</label>
              <div className="grid grid-cols-2 gap-1.5">
                {DECORATIONS.map(d => (
                  <button key={d.value} onClick={() => store.toggleDecoration(d.value)}
                    className={`px-2 py-1.5 rounded text-xs font-medium transition-colors ${f.decorations.includes(d.value)?'bg-fuchsia-600':'bg-gray-700 hover:bg-gray-600'}`}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Decoration Density */}
            <div>
              <label className="text-xs text-gray-400">装饰密度: {(f.decorationDensity * 100).toFixed(0)}%</label>
              <input type="range" min={0.1} max={1} step={0.05} value={f.decorationDensity}
                onChange={e => store.setDecorationDensity(Number(e.target.value))} className="w-full accent-lime-500" />
            </div>
          </div>
        )}
      </div>

      {/* Export */}
      <div className="flex gap-2 mt-2 pt-2 border-t border-gray-700">
        <button onClick={() => store.exportSvg()} className="flex-1 py-2 bg-teal-600 rounded text-sm font-medium hover:bg-teal-500">⬇ SVG</button>
        <button onClick={() => store.exportPng()} className="flex-1 py-2 bg-rose-600 rounded text-sm font-medium hover:bg-rose-500">⬇ PNG</button>
      </div>
    </div>
  )
}

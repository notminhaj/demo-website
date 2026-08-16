import { useState } from 'react'
import type { DailyForecast } from '../../api/weather'
import './TempChart.css'

interface Props {
  days: DailyForecast[]
}

const WIDTH = 720
const HEIGHT = 200
const PAD = { top: 16, right: 64, bottom: 28, left: 40 }

function formatDay(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })
}

export default function TempChart({ days }: Props) {
  const [hover, setHover] = useState<number | null>(null)

  const temps = days.flatMap((d) => [d.tempMax, d.tempMin])
  const min = Math.floor(Math.min(...temps) / 5) * 5
  const max = Math.ceil(Math.max(...temps) / 5) * 5
  const span = Math.max(max - min, 1)

  const plotW = WIDTH - PAD.left - PAD.right
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const x = (i: number) => PAD.left + (days.length > 1 ? (i / (days.length - 1)) * plotW : plotW / 2)
  const y = (t: number) => PAD.top + plotH - ((t - min) / span) * plotH

  const gridStep = span <= 15 ? 5 : 10
  const gridLines: number[] = []
  for (let t = min; t <= max; t += gridStep) gridLines.push(t)

  const highPath = days.map((d, i) => `${x(i)},${y(d.tempMax)}`).join(' ')
  const lowPath = days.map((d, i) => `${x(i)},${y(d.tempMin)}`).join(' ')
  const last = days.length - 1

  const hovered = hover !== null ? days[hover] : null
  const tooltipX = hover !== null ? Math.min(Math.max(x(hover) - 56, PAD.left), WIDTH - PAD.right - 56) : 0

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * WIDTH
    const ratio = (px - PAD.left) / plotW
    const index = Math.round(ratio * (days.length - 1))
    setHover(Math.min(Math.max(index, 0), days.length - 1))
  }

  return (
    <section className="card temp-chart" aria-label="Seven day temperature trend">
      <div className="temp-chart__header">
        <h2 className="temp-chart__title">Temperature Trend</h2>
        <div className="temp-chart__legend">
          <span className="temp-chart__legend-item">
            <span className="temp-chart__dot temp-chart__dot--high" aria-hidden="true" /> High
          </span>
          <span className="temp-chart__legend-item">
            <span className="temp-chart__dot temp-chart__dot--low" aria-hidden="true" /> Low
          </span>
        </div>
      </div>
      <svg
        className="temp-chart__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Line chart of daily high and low temperatures for the next 7 days"
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
      >
        {gridLines.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={y(t)}
              y2={y(t)}
              className="temp-chart__grid"
            />
            <text x={PAD.left - 8} y={y(t) + 4} className="temp-chart__axis" textAnchor="end">
              {t}°
            </text>
          </g>
        ))}

        {days.map((d, i) => (
          <text key={d.date} x={x(i)} y={HEIGHT - 8} className="temp-chart__axis" textAnchor="middle">
            {formatDay(d.date)}
          </text>
        ))}

        <polyline points={highPath} className="temp-chart__line temp-chart__line--high" />
        <polyline points={lowPath} className="temp-chart__line temp-chart__line--low" />

        <text x={x(last) + 10} y={y(days[last].tempMax) + 4} className="temp-chart__end-label">
          High
        </text>
        <text x={x(last) + 10} y={y(days[last].tempMin) + 4} className="temp-chart__end-label">
          Low
        </text>

        {hover !== null && hovered && (
          <g>
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.top}
              y2={PAD.top + plotH}
              className="temp-chart__crosshair"
            />
            <circle cx={x(hover)} cy={y(hovered.tempMax)} r={4} className="temp-chart__marker temp-chart__marker--high" />
            <circle cx={x(hover)} cy={y(hovered.tempMin)} r={4} className="temp-chart__marker temp-chart__marker--low" />
            <g transform={`translate(${tooltipX}, ${PAD.top})`}>
              <rect width={112} height={40} rx={8} className="temp-chart__tooltip-box" />
              <text x={56} y={17} textAnchor="middle" className="temp-chart__tooltip-day">
                {formatDay(hovered.date)}
              </text>
              <text x={56} y={32} textAnchor="middle" className="temp-chart__tooltip-vals">
                {Math.round(hovered.tempMax)}° / {Math.round(hovered.tempMin)}°
              </text>
            </g>
          </g>
        )}
      </svg>
    </section>
  )
}

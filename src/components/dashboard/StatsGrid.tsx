import type { CurrentWeather } from '../../api/weather'
import './StatsGrid.css'

interface Props {
  current: CurrentWeather
  uvIndexMax: number
}

function DropletIcon() {
  return (
    <svg className="stat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.7 6.6 9.8a6.75 6.75 0 1 0 10.8 0Z" />
    </svg>
  )
}

function WindIcon() {
  return (
    <svg className="stat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h9a3 3 0 1 0-3-3" />
      <path d="M3 12h13a3 3 0 1 1-3 3" />
      <path d="M3 16h7a2.5 2.5 0 1 1-2.5 2.5" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg className="stat__icon stat__icon--accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function GaugeIcon() {
  return (
    <svg className="stat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 14a8 8 0 1 1 16 0" />
      <path d="M12 14 15 9" />
      <path d="M4 18h16" />
    </svg>
  )
}

export default function StatsGrid({ current, uvIndexMax }: Props) {
  const stats = [
    { label: 'Humidity', value: `${Math.round(current.humidity)}%`, icon: <DropletIcon /> },
    { label: 'Wind', value: `${Math.round(current.windSpeed)} km/h`, icon: <WindIcon /> },
    { label: 'UV Index', value: uvIndexMax.toFixed(1), icon: <SunIcon /> },
    { label: 'Pressure', value: `${Math.round(current.pressure)} hPa`, icon: <GaugeIcon /> },
  ]

  return (
    <section className="stats" aria-label="Current statistics">
      {stats.map((stat) => (
        <div className="card stat" key={stat.label}>
          {stat.icon}
          <p className="stat__label">{stat.label}</p>
          <p className="stat__value">{stat.value}</p>
        </div>
      ))}
    </section>
  )
}

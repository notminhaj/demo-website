import { describeWeather, type DailyForecast } from '../../api/weather'
import './DailyDetail.css'

interface Props {
  days: DailyForecast[]
}

function formatDate(date: string): { day: string; full: string } {
  const d = new Date(`${date}T12:00:00`)
  return {
    day: d.toLocaleDateString(undefined, { weekday: 'long' }),
    full: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  }
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export default function DailyDetail({ days }: Props) {
  return (
    <section className="daily" aria-label="Daily forecast details">
      {days.map((day) => {
        const condition = describeWeather(day.weatherCode)
        const { day: weekday, full } = formatDate(day.date)
        return (
          <div className="card daily__row" key={day.date}>
            <div className="daily__date">
              <span className="daily__weekday">{weekday}</span>
              <span className="daily__full-date">{full}</span>
            </div>
            <span className="daily__glyph" role="img" aria-label={condition.label}>
              {condition.icon}
            </span>
            <span className="daily__condition">{condition.label}</span>
            <div className="daily__extras">
              <span className="daily__extra">💧 {Math.round(day.precipProbability)}%</span>
              <span className="daily__extra">🌅 {formatTime(day.sunrise)}</span>
              <span className="daily__extra">🌇 {formatTime(day.sunset)}</span>
            </div>
            <div className="daily__temps">
              <span className="daily__high">{Math.round(day.tempMax)}°</span>
              <span className="daily__low">{Math.round(day.tempMin)}°</span>
            </div>
          </div>
        )
      })}
    </section>
  )
}

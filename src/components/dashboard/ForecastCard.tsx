import { describeWeather, type DailyForecast } from '../../api/weather'

interface Props {
  day: DailyForecast
}

function formatDay(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })
}

export default function ForecastCard({ day }: Props) {
  const condition = describeWeather(day.weatherCode)
  return (
    <div className="card forecast-card">
      <span className="forecast-card__day">{formatDay(day.date)}</span>
      <span className="forecast-card__glyph" role="img" aria-label={condition.label}>
        {condition.icon}
      </span>
      <span className="forecast-card__high">{Math.round(day.tempMax)}°</span>
      <span className="forecast-card__low">{Math.round(day.tempMin)}°</span>
      <span className="forecast-card__precip">💧 {Math.round(day.precipProbability)}%</span>
    </div>
  )
}

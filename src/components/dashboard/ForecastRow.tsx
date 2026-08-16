import type { DailyForecast } from '../../api/weather'
import ForecastCard from './ForecastCard'
import './ForecastRow.css'

interface Props {
  days: DailyForecast[]
}

export default function ForecastRow({ days }: Props) {
  return (
    <section aria-label="Five day forecast">
      <h2 className="section-title">5-Day Forecast</h2>
      <div className="forecast-row__grid">
        {days.slice(0, 5).map((day) => (
          <ForecastCard key={day.date} day={day} />
        ))}
      </div>
    </section>
  )
}

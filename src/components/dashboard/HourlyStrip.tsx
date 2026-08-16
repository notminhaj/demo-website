import { describeWeather, type HourlyForecast } from '../../api/weather'
import './HourlyStrip.css'

interface Props {
  hours: HourlyForecast[]
}

function formatHour(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric' })
}

export default function HourlyStrip({ hours }: Props) {
  return (
    <section aria-label="Hourly forecast">
      <h2 className="section-title">Next 12 Hours</h2>
      <div className="hourly">
        {hours.slice(0, 12).map((hour) => {
          const condition = describeWeather(hour.weatherCode)
          return (
            <div className="hourly__chip" key={hour.time}>
              <span className="hourly__hour">{formatHour(hour.time)}</span>
              <span className="hourly__glyph" role="img" aria-label={condition.label}>
                {condition.icon}
              </span>
              <span className="hourly__temp">{Math.round(hour.temperature)}°</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

import { describeWeather, type CurrentWeather } from '../../api/weather'
import { formatCity, type City } from '../../api/geocoding'
import './CurrentConditions.css'

interface Props {
  city: City
  current: CurrentWeather
}

export default function CurrentConditions({ city, current }: Props) {
  const condition = describeWeather(current.weatherCode, current.isDay)
  const date = new Date(current.time).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className="hero" aria-label="Current conditions">
      <div className="hero__left">
        <h2 className="hero__location">{formatCity(city)}</h2>
        <p className="hero__date">{date}</p>
        <p className="hero__temp">{Math.round(current.temperature)}°C</p>
        <p className="hero__condition">{condition.label}</p>
      </div>
      <div className="hero__right">
        <span className="hero__glyph" role="img" aria-label={condition.label}>
          {condition.icon}
        </span>
        <p className="hero__feels-like">
          Feels like {Math.round(current.apparentTemperature)}°C
        </p>
      </div>
    </section>
  )
}

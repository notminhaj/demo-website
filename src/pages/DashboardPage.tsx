import { useLocation } from '../context/LocationContext'
import { useWeather } from '../hooks/useWeather'
import SearchBar from '../components/search/SearchBar'
import CurrentConditions from '../components/dashboard/CurrentConditions'
import StatsGrid from '../components/dashboard/StatsGrid'
import HourlyStrip from '../components/dashboard/HourlyStrip'
import ForecastRow from '../components/dashboard/ForecastRow'

export default function DashboardPage() {
  const { city } = useLocation()
  const { data, loading, error } = useWeather()

  return (
    <div className="container page">
      <SearchBar />
      {loading && <p>Loading weather for {city.name}…</p>}
      {error && <p role="alert">Could not load weather data: {error}</p>}
      {data && (
        <>
          <CurrentConditions city={city} current={data.current} />
          <StatsGrid current={data.current} uvIndexMax={data.daily[0]?.uvIndexMax ?? 0} />
          <HourlyStrip hours={data.hourly} />
          <ForecastRow days={data.daily} />
        </>
      )}
    </div>
  )
}

import { useLocation } from '../context/LocationContext'
import { useWeather } from '../hooks/useWeather'
import SearchBar from '../components/search/SearchBar'
import TempChart from '../components/forecast/TempChart'
import DailyDetail from '../components/forecast/DailyDetail'

export default function ForecastPage() {
  const { city } = useLocation()
  const { data, loading, error } = useWeather()

  return (
    <div className="container page">
      <h1 className="page-title">7-Day Forecast — {city.name}</h1>
      <SearchBar />
      {loading && <p>Loading forecast…</p>}
      {error && <p role="alert">Could not load forecast: {error}</p>}
      {data && (
        <>
          <TempChart days={data.daily} />
          <DailyDetail days={data.daily} />
        </>
      )}
    </div>
  )
}

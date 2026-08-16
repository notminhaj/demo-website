import { useLocation } from '../context/LocationContext'
import SearchBar from '../components/search/SearchBar'
import RadarMap from '../components/radar/RadarMap'

export default function RadarPage() {
  const { city } = useLocation()

  return (
    <div className="container page">
      <h1 className="page-title">Precipitation Radar — {city.name}</h1>
      <SearchBar />
      <RadarMap city={city} />
    </div>
  )
}

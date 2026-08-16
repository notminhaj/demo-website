import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { formatCity, type City } from '../../api/geocoding'
import './RadarMap.css'

// Vite bundles Leaflet's marker images to hashed URLs the library can't guess.
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

interface Props {
  city: City
}

interface RainViewerResponse {
  host: string
  radar?: {
    past?: Array<{ time: number; path: string }>
  }
}

export default function RadarMap({ city }: Props) {
  const [radarUrl, setRadarUrl] = useState<string | null>(null)
  const [radarTime, setRadarTime] = useState<Date | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('https://api.rainviewer.com/public/weather-maps.json')
      .then((res) => res.json())
      .then((data: RainViewerResponse) => {
        const frames = data.radar?.past
        if (!cancelled && frames && frames.length > 0) {
          const latest = frames[frames.length - 1]
          setRadarUrl(`${data.host}${latest.path}/256/{z}/{x}/{y}/2/1_1.png`)
          setRadarTime(new Date(latest.time * 1000))
        }
      })
      .catch(() => {
        // Radar overlay is best-effort; the base map still renders without it.
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <div className="card radar__map-card">
        <MapContainer
          key={city.id}
          center={[city.latitude, city.longitude]}
          zoom={7}
          scrollWheelZoom={false}
          className="radar__map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {radarUrl && <TileLayer attribution="Radar &copy; RainViewer" url={radarUrl} opacity={0.7} />}
          <Marker position={[city.latitude, city.longitude]} icon={defaultIcon}>
            <Popup>{formatCity(city)}</Popup>
          </Marker>
        </MapContainer>
      </div>
      <p className="radar__legend">
        Precipitation radar via RainViewer
        {radarTime && ` — last updated ${radarTime.toLocaleTimeString()}`}. Base map ©
        OpenStreetMap contributors.
      </p>
    </div>
  )
}

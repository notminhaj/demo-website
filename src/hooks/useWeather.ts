import { useEffect, useState } from 'react'
import { fetchWeather, type WeatherData } from '../api/weather'
import { useLocation } from '../context/LocationContext'

const cache = new Map<string, WeatherData>()

interface UseWeatherResult {
  data: WeatherData | null
  loading: boolean
  error: string | null
}

export function useWeather(): UseWeatherResult {
  const { city } = useLocation()
  const key = `${city.latitude},${city.longitude}`
  const [data, setData] = useState<WeatherData | null>(() => cache.get(key) ?? null)
  const [loading, setLoading] = useState(!cache.has(key))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const cached = cache.get(key)
    if (cached) {
      setData(cached)
      setLoading(false)
      setError(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    fetchWeather(city.latitude, city.longitude)
      .then((weather) => {
        cache.set(key, weather)
        if (!cancelled) {
          setData(weather)
          setLoading(false)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load weather data')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [key, city.latitude, city.longitude])

  return { data, loading, error }
}

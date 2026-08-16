const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'

export interface City {
  id: number
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
}

interface GeocodingResponse {
  results?: Array<{
    id: number
    name: string
    country?: string
    admin1?: string
    latitude: number
    longitude: number
  }>
}

export async function searchCities(query: string): Promise<City[]> {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []

  const params = new URLSearchParams({
    name: trimmed,
    count: '6',
    language: 'en',
    format: 'json',
  })

  const res = await fetch(`${GEOCODING_URL}?${params}`)
  if (!res.ok) {
    throw new Error(`Geocoding request failed (${res.status})`)
  }
  const data: GeocodingResponse = await res.json()

  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? '',
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }))
}

export function formatCity(city: City): string {
  const region = city.admin1 && city.admin1 !== city.name ? `, ${city.admin1}` : ''
  return `${city.name}${region}, ${city.country}`
}

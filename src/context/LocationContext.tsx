import { createContext, useContext, useState, type ReactNode } from 'react'
import type { City } from '../api/geocoding'

const DEFAULT_CITY: City = {
  id: 5391959,
  name: 'San Francisco',
  country: 'United States',
  admin1: 'California',
  latitude: 37.7749,
  longitude: -122.4194,
}

interface LocationContextValue {
  city: City
  setCity: (city: City) => void
}

const LocationContext = createContext<LocationContextValue>({
  city: DEFAULT_CITY,
  setCity: () => {},
})

export function LocationProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<City>(DEFAULT_CITY)
  return <LocationContext.Provider value={{ city, setCity }}>{children}</LocationContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLocation() {
  return useContext(LocationContext)
}

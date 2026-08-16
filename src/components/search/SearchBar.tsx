import { useEffect, useRef, useState } from 'react'
import { formatCity, searchCities, type City } from '../../api/geocoding'
import { useLocation } from '../../context/LocationContext'
import './SearchBar.css'

export default function SearchBar() {
  const { setCity } = useLocation()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<City[]>([])
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      setOpen(false)
      return
    }

    const timer = window.setTimeout(() => {
      searchCities(query)
        .then((cities) => {
          setResults(cities)
          setOpen(cities.length > 0)
        })
        .catch(() => setResults([]))
    }, 300)

    return () => window.clearTimeout(timer)
  }, [query])

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  function selectCity(city: City) {
    setCity(city)
    setQuery('')
    setResults([])
    setOpen(false)
  }

  return (
    <div className="search" ref={rootRef}>
      <input
        className="search__input"
        type="search"
        placeholder="Search for a city…"
        value={query}
        aria-label="Search for a city"
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setOpen(results.length > 0)}
      />
      {open && (
        <ul className="search__dropdown" role="listbox">
          {results.map((city) => (
            <li key={city.id}>
              <button type="button" className="search__option" onClick={() => selectCity(city)}>
                {formatCity(city)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

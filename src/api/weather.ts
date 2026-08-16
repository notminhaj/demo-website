const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

export interface CurrentWeather {
  time: string
  temperature: number
  apparentTemperature: number
  humidity: number
  windSpeed: number
  pressure: number
  weatherCode: number
  isDay: boolean
}

export interface HourlyForecast {
  time: string
  temperature: number
  weatherCode: number
  precipProbability: number
}

export interface DailyForecast {
  date: string
  weatherCode: number
  tempMax: number
  tempMin: number
  precipProbability: number
  uvIndexMax: number
  sunrise: string
  sunset: string
}

export interface WeatherData {
  current: CurrentWeather
  hourly: HourlyForecast[]
  daily: DailyForecast[]
}

interface OpenMeteoResponse {
  current: {
    time: string
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    surface_pressure: number
    weather_code: number
    is_day: number
  }
  hourly: {
    time: string[]
    temperature_2m: number[]
    weather_code: number[]
    precipitation_probability: number[]
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_probability_max: number[]
    uv_index_max: number[]
    sunrise: string[]
    sunset: string[]
  }
}

export async function fetchWeather(latitude: number, longitude: number): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,surface_pressure,weather_code,is_day',
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '7',
  })

  const res = await fetch(`${FORECAST_URL}?${params}`)
  if (!res.ok) {
    throw new Error(`Weather request failed (${res.status})`)
  }
  const data: OpenMeteoResponse = await res.json()

  // Hourly data starts at midnight local time; keep from the current hour onward.
  const nowIndex = data.hourly.time.findIndex((t) => t >= data.current.time)
  const startIndex = nowIndex === -1 ? 0 : nowIndex

  return {
    current: {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      pressure: data.current.surface_pressure,
      weatherCode: data.current.weather_code,
      isDay: data.current.is_day === 1,
    },
    hourly: data.hourly.time.slice(startIndex, startIndex + 24).map((time, i) => ({
      time,
      temperature: data.hourly.temperature_2m[startIndex + i],
      weatherCode: data.hourly.weather_code[startIndex + i],
      precipProbability: data.hourly.precipitation_probability[startIndex + i],
    })),
    daily: data.daily.time.map((date, i) => ({
      date,
      weatherCode: data.daily.weather_code[i],
      tempMax: data.daily.temperature_2m_max[i],
      tempMin: data.daily.temperature_2m_min[i],
      precipProbability: data.daily.precipitation_probability_max[i],
      uvIndexMax: data.daily.uv_index_max[i],
      sunrise: data.daily.sunrise[i],
      sunset: data.daily.sunset[i],
    })),
  }
}

interface WeatherCondition {
  label: string
  icon: string
  nightIcon?: string
}

// WMO weather interpretation codes (WW), as returned by Open-Meteo.
const WEATHER_CODES: Record<number, WeatherCondition> = {
  0: { label: 'Clear sky', icon: '☀️', nightIcon: '🌙' },
  1: { label: 'Mainly clear', icon: '🌤️', nightIcon: '🌙' },
  2: { label: 'Partly cloudy', icon: '⛅', nightIcon: '☁️' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Fog', icon: '🌫️' },
  48: { label: 'Depositing rime fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Moderate drizzle', icon: '🌦️' },
  55: { label: 'Dense drizzle', icon: '🌧️' },
  56: { label: 'Freezing drizzle', icon: '🌧️' },
  57: { label: 'Dense freezing drizzle', icon: '🌧️' },
  61: { label: 'Slight rain', icon: '🌦️' },
  63: { label: 'Moderate rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  66: { label: 'Freezing rain', icon: '🌧️' },
  67: { label: 'Heavy freezing rain', icon: '🌧️' },
  71: { label: 'Slight snowfall', icon: '🌨️' },
  73: { label: 'Moderate snowfall', icon: '🌨️' },
  75: { label: 'Heavy snowfall', icon: '❄️' },
  77: { label: 'Snow grains', icon: '❄️' },
  80: { label: 'Slight rain showers', icon: '🌦️' },
  81: { label: 'Moderate rain showers', icon: '🌧️' },
  82: { label: 'Violent rain showers', icon: '🌧️' },
  85: { label: 'Slight snow showers', icon: '🌨️' },
  86: { label: 'Heavy snow showers', icon: '🌨️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️' },
  99: { label: 'Thunderstorm with heavy hail', icon: '⛈️' },
}

export function describeWeather(code: number, isDay = true): WeatherCondition {
  const condition = WEATHER_CODES[code] ?? { label: 'Unknown', icon: '🌡️' }
  if (!isDay && condition.nightIcon) {
    return { ...condition, icon: condition.nightIcon }
  }
  return condition
}

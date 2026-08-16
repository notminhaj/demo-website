import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LocationProvider } from './context/LocationContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import DashboardPage from './pages/DashboardPage'
import ForecastPage from './pages/ForecastPage'
import RadarPage from './pages/RadarPage'
import AboutPage from './pages/AboutPage'

function App() {
  return (
    <BrowserRouter>
      <LocationProvider>
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/forecast" element={<ForecastPage />} />
            <Route path="/radar" element={<RadarPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </LocationProvider>
    </BrowserRouter>
  )
}

export default App

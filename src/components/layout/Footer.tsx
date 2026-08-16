import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <p className="footer__wordmark">SkyCast</p>
            <p className="footer__tagline">
              A demo weather dashboard showing live forecasts and radar in a clean,
              modern interface.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__links">
              <li>
                <Link to="/" className="footer__link">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/forecast" className="footer__link">
                  Forecast
                </Link>
              </li>
              <li>
                <Link to="/radar" className="footer__link">
                  Radar
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer__link">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Data</h3>
            <ul className="footer__links">
              <li>
                <a
                  href="https://open-meteo.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer__link"
                >
                  Open-Meteo
                </a>
              </li>
              <li>
                <a
                  href="https://www.rainviewer.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer__link"
                >
                  RainViewer
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 SkyCast Demo. Weather data for demonstration purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

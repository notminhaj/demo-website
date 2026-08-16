import { NavLink } from 'react-router-dom'
import './Header.css'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard' },
  { to: '/forecast', label: 'Forecast' },
  { to: '/radar', label: 'Radar' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="header__logo">
          <span className="header__logo-glyph" aria-hidden="true">
            ☀
          </span>
          SkyCast
        </NavLink>
        <nav aria-label="Main">
          <ul className="header__nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive ? 'header__link header__link--active' : 'header__link'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

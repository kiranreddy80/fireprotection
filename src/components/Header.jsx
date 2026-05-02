import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  FlameIcon, PinIcon, MailIcon, PhoneIcon,
  LinkedinIcon, FacebookIcon, InstagramIcon
} from './Icons.jsx'

const SOLUTIONS = [
  'Fire Fighting', 'Hydrant Line', 'Sprinkler Line', 'Monitors & Machines',
  'Foam Systems', 'Deluge & Valves', 'Dry Chemical Powder', 'Water Mist Systems',
  'Gaseous Suppression', 'Fire Alarm Detection', 'Oil Tank Fire Systems',
]
const PRODUCTS = [
  'Fire Hoses', 'Fire Pumps', 'Fire Alarm Systems', 'Valves',
  'Sprinklers', 'Foam Equipments', 'Monitors', 'Nozzles',
  'Cabinets', 'Stand Post Hydrants', 'Couplings & Adaptors', 'Hose Reels',
]
const INDUSTRIES = [
  'Marine & Oil Platforms', 'Offshore Oil Rigs', 'Power Plants',
  'Building & Construction', 'Data Server Rooms', 'Airlines & Airports',
  'Road & Rail Tunnels', 'Warehouses & Hangers', 'Pharmaceutical',
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <span className="topbar__item"><PinIcon className="ic" />Plot 24, HITEC Square, Madhapur, Hyderabad – 500 085</span>
            <span className="topbar__item"><MailIcon className="ic" />info@sentinelfire.in</span>
          </div>
          <div className="topbar__right">
            <span className="topbar__item topbar__hours">Mon – Sat · 9 AM – 6 PM</span>
            <a className="topbar__item topbar__phone" href="tel:04043511500"><PhoneIcon className="ic" />040 43511500 / 501</a>
            <div className="topbar__social">
              <a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo__mark"><FlameIcon /></span>
            <span className="logo__text">
              <strong>Sentinel</strong>
              <small>Fire Solutions</small>
            </span>
          </Link>

          <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
            <ul className="nav__list">
              <li><NavLink to="/" end className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>Home</NavLink></li>

              <li className="has-dropdown">
                <NavLink to="/solutions" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>
                  Solutions <span className="caret"></span>
                </NavLink>
                <ul className="dropdown">
                  {SOLUTIONS.map(s => (
                    <li key={s}><Link to="/solutions" onClick={closeMenu}>{s}</Link></li>
                  ))}
                </ul>
              </li>

              <li className="has-dropdown">
                <NavLink to="/products" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>
                  Products <span className="caret"></span>
                </NavLink>
                <ul className="dropdown">
                  {PRODUCTS.map(p => (
                    <li key={p}><Link to="/products" onClick={closeMenu}>{p}</Link></li>
                  ))}
                </ul>
              </li>

              <li className="has-dropdown">
                <NavLink to="/industries" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>
                  Industries <span className="caret"></span>
                </NavLink>
                <ul className="dropdown">
                  {INDUSTRIES.map(i => (
                    <li key={i}><Link to="/industries" onClick={closeMenu}>{i}</Link></li>
                  ))}
                </ul>
              </li>

              <li><NavLink to="/systems" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>Systems</NavLink></li>
              <li><NavLink to="/about" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>Company</NavLink></li>
              <li><NavLink to="/contact" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} onClick={closeMenu}>Contact</NavLink></li>
            </ul>
          </nav>

          <Link to="/contact" className="btn btn--primary header__cta">Get a Quote</Link>
          <button
            className={`hamburger ${open ? 'active' : ''}`}
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
    </>
  )
}

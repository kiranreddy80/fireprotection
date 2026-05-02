import { Link } from 'react-router-dom'
import { FlameIcon, LinkedinIcon, FacebookIcon, InstagramIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link to="/" className="logo logo--light">
            <span className="logo__mark"><FlameIcon /></span>
            <span className="logo__text"><strong>Sentinel</strong><small>Fire Solutions</small></span>
          </Link>
          <p>ISO 9001:2015 certified fire-fighting and fire safety equipment manufacturer trusted by industry leaders for over six decades.</p>
          <div className="footer__social">
            <a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/industries">Industries</Link></li>
            <li><Link to="/systems">Systems</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><a href="#">Download Brochure</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Top Solutions</h4>
          <ul>
            <li><Link to="/solutions">Fire Fighting</Link></li>
            <li><Link to="/solutions">Hydrant Lines</Link></li>
            <li><Link to="/solutions">Sprinkler Systems</Link></li>
            <li><Link to="/solutions">Foam Suppression</Link></li>
            <li><Link to="/solutions">Fire Alarms</Link></li>
            <li><Link to="/solutions">Gaseous Suppression</Link></li>
          </ul>
        </div>

        <div className="footer__col footer__contact">
          <h4>Reach Us</h4>
          <ul>
            <li><strong>Hyderabad HQ</strong><br />Plot 24, HITEC Square, Madhapur, Hyderabad – 500 085</li>
            <li>📞 040 43511500 / 501</li>
            <li>✉️ info@sentinelfire.in</li>
          </ul>
          <form className="news" onSubmit={(e) => { e.preventDefault(); e.target.reset(); alert('Thank you — you are subscribed!') }}>
            <input type="email" placeholder="Your email for updates" required />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bot-inner">
          <p>© 2022–2026 Sentinel Fire Solutions Pvt. Ltd. All rights reserved.</p>
          <ul>
            <li><a href="#">Sitemap</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>About <span className="text-gradient">Sentinel</span></h1>
          <p>Six decades of pioneering fire safety, trusted by industry leaders across the globe.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>About</span></div>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container story-grid">
          <div className="story-img">
            <img src="https://images.unsplash.com/photo-1582566402889-0d9d2f7e4e36?w=900&h=700&fit=crop&q=80" alt="Sentinel fire-fighting team" />
            <div className="story-img__badge">
              <strong>60+</strong>
              <span>Years</span>
            </div>
          </div>
          <div>
            <span className="eyebrow">Our Story</span>
            <h2>Pioneering Fire Safety Since 1965</h2>
            <p>Sentinel Fire Solutions is an <strong>ISO 9001:2015 certified</strong> fire-fighting and fire safety equipment manufacturer with an extensive intercontinental supply chain, offering a wide range of fire rescue and safeguard products.</p>
            <p>As a proud member of the <strong>National Fire Protection Association</strong>, our products carry approvals from ISI, UL, FM, VdS, LPCB, and GL — adhering to BIS, EN, and NFPA standards.</p>
            <p>Today, with offices in Hyderabad, Delhi and Bangalore, and a state-of-the-art factory in Patancheru, we serve over <strong>1 million happy customers</strong> and have delivered <strong>100 million+ products</strong> worldwide.</p>
            <Link to="/contact" className="btn btn--primary">Partner With Us</Link>
          </div>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="section about" style={{paddingTop: 0}}>
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">What Drives Us</span>
            <h2 className="section__title">Mission · Vision · <span className="text-orange">Values</span></h2>
          </div>
          <div className="mvv-grid">
            <div className="mvv">
              <div className="mvv__icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To deliver world-class fire-fighting solutions that protect lives, assets and the environment — through engineering excellence and uncompromising quality.</p>
            </div>
            <div className="mvv mvv--feature">
              <div className="mvv__icon">🌟</div>
              <h3>Our Vision</h3>
              <p>To be the most trusted name in global fire safety — pioneering innovation, setting industry standards and saving more lives every single year.</p>
            </div>
            <div className="mvv">
              <div className="mvv__icon">💎</div>
              <h3>Our Values</h3>
              <p>Integrity, innovation, customer-centricity and operational excellence — the four pillars that have guided every product, every project, every partnership.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section" style={{background: 'var(--cream)'}}>
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Our Journey</span>
            <h2 className="section__title">Six Decades of <span className="text-orange">Milestones</span></h2>
          </div>
          <div className="timeline">
            <div className="tl-card">
              <div className="tl-year">1965</div>
              <h4>Founded</h4>
              <p>Sentinel Fire Solutions established in Hyderabad with a single-product line.</p>
            </div>
            <div className="tl-card">
              <div className="tl-year">1985</div>
              <h4>Pan-India Reach</h4>
              <p>Opened Delhi, Bangalore and Mumbai offices, expanded product portfolio 4×.</p>
            </div>
            <div className="tl-card">
              <div className="tl-year">2002</div>
              <h4>Global Exports</h4>
              <p>Began exporting to ADNOC, BAPCO and Middle East refineries.</p>
            </div>
            <div className="tl-card">
              <div className="tl-year">2025</div>
              <h4>1M+ Customers</h4>
              <p>Crossed 1M customers, 100M products & 50+ country footprint.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Approvals & Compliance</span>
            <h2 className="section__title">Certified to <span className="text-orange">Global Standards</span></h2>
            <p className="section__lead">Our products carry approvals & certifications from the world's most respected authorities.</p>
          </div>
          <div className="cert-grid">
            {['ISO', 'ISI', 'UL', 'FM', 'VdS', 'LPCB', 'GL', 'BIS', 'EN', 'NFPA', 'CE', 'BS'].map(c => (
              <div key={c} className="cert">{c}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container cta-strip__inner">
          <div>
            <h2>Join 1 Million+ customers who trust Sentinel</h2>
            <p>From small businesses to global refineries — we protect what matters.</p>
          </div>
          <div className="cta-strip__btns">
            <Link to="/contact" className="btn btn--white">Become a Partner</Link>
          </div>
        </div>
      </section>
    </>
  )
}

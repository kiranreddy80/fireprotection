import { useState } from 'react'
import { Link } from 'react-router-dom'

const LOCATIONS = [
  { city: 'Hyderabad HQ', addr: 'Plot 24, HITEC Square, Madhapur, Hyderabad – 500 085', tel: '040 43511500 / 501', mob: '+91 9619434949', tag: 'Head Office' },
  { city: 'New Delhi', addr: '205, Skyline House, 85 Nehru Place, New Delhi – 110019', tel: '011-41025827', mob: '98101 63755', tag: 'Regional Office' },
  { city: 'Bangalore', addr: '#42, 2nd Floor, MG Road, Bangalore – 560001', tel: '+91 80 24077421', mob: '96861 91702', tag: 'Regional Office' },
  { city: 'Patancheru Factory', addr: 'Plot No. 5 & 6, Industrial Estate, Patancheru, Sangareddy, Telangana – 502319', tel: '+91 8455 277421', mob: '73045 70975', tag: 'Manufacturing' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    e.target.reset()
  }

  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>Get in <span className="text-gradient">Touch</span></h1>
          <p>Talk to our certified fire-safety experts. We respond within 24 hours.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>Contact</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Reach Our Team</h2>
            <p>Whether you have a project enquiry, a product question or a service request — we are here to help.</p>
            <div className="ci-list">
              <div className="ci-item">
                <div className="ci-icon">📍</div>
                <div>
                  <h5>Head Office</h5>
                  <p>Plot 24, HITEC Square, Madhapur, Hyderabad – 500 085</p>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon">📞</div>
                <div>
                  <h5>Phone Lines</h5>
                  <p>040 43511500 / 501<br />Domestic: +91 9619434949<br />Export: +91 9167621369</p>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon">✉️</div>
                <div>
                  <h5>Email Us</h5>
                  <p>info@sentinelfire.in</p>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon">⏰</div>
                <div>
                  <h5>Working Hours</h5>
                  <p>Mon – Sat · 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send Us a Message</h2>
            <p>Fill the form and our team will respond within 24 hours.</p>
            {submitted && <div className="form-success">✓ Thank you! Your message has been received.</div>}
            <div className="form-row">
              <div className="form-field">
                <label>Full Name *</label>
                <input type="text" required placeholder="Your name" />
              </div>
              <div className="form-field">
                <label>Company</label>
                <input type="text" placeholder="Your company" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Email *</label>
                <input type="email" required placeholder="you@company.com" />
              </div>
              <div className="form-field">
                <label>Phone *</label>
                <input type="tel" required placeholder="+91 ..." />
              </div>
            </div>
            <div className="form-row form-row--full">
              <div className="form-field">
                <label>Enquiry Type *</label>
                <select required>
                  <option value="">Select an option</option>
                  <option>Solutions Enquiry</option>
                  <option>Product Quote</option>
                  <option>Industry Project</option>
                  <option>System Installation</option>
                  <option>Service / AMC</option>
                  <option>Distribution / Reseller</option>
                </select>
              </div>
            </div>
            <div className="form-row form-row--full">
              <div className="form-field">
                <label>Message *</label>
                <textarea required placeholder="Tell us about your requirement..."></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn--primary" style={{width: '100%', justifyContent: 'center'}}>
              Send Message <span className="arr">→</span>
            </button>
          </form>
        </div>
      </section>

      <section className="section" style={{background: 'var(--cream)'}}>
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Our Locations</span>
            <h2 className="section__title">Find Us <span className="text-orange">Nearby</span></h2>
            <p className="section__lead">Four offices across India serving customers in 50+ countries.</p>
          </div>
          <div className="locations">
            {LOCATIONS.map(l => (
              <div key={l.city} className="loc">
                <span className="loc__tag">{l.tag}</span>
                <h4>{l.city}</h4>
                <p>{l.addr}</p>
                <p><strong>Tel:</strong> {l.tel}</p>
                <p><strong>Mobile:</strong> {l.mob}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

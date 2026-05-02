import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Counter from '../components/Counter.jsx'
import IndustryIcon from '../components/IndustryIcon.jsx'
import Reveal from '../components/Reveal.jsx'
import useReveal from '../hooks/useReveal.js'
import { ai } from '../utils/ai.js'

// Verified firefighter / fire-truck photos that rotate as the hero background.
const HERO_IMGS = [
  { id: 'premium_photo-1661490162121-41df314e1ef1', p: true },  // firefighter w/ hose
  { id: 'photo-1576707995936-a6cffe26ef7b',         p: false }, // firefighter team
  { id: 'premium_photo-1683133357376-ee581f35158c', p: true },  // firefighter inspecting hoses
  { id: 'photo-1622783089891-ddf18baab338',         p: false }, // red fire truck
  { id: 'photo-1634468413956-831adf9d5a06',         p: false }, // firefighter action
]
const heroImg = ({ id, p }) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=1920&h=1200&fit=crop&q=80&auto=format`

// Verified Unsplash photo IDs. `p` = use plus.unsplash.com (premium).
const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=1100&h=750&fit=crop&q=80&auto=format`

const SOLUTIONS = [
  { id: 'fire-fighting', title: 'Fire Fighting',  desc: 'Expertly equipped to tackle all types of fire emergencies with precision and efficiency.',                                features: ['Rapid Response', 'Trained Crews', 'Mobile Vehicles', 'NFPA Compliant'], img: u('premium_photo-1663126664245-94c2feaa8d95', true) },
  { id: 'hydrant', title: 'Hydrant Line',          desc: 'Reliable and robust hydrant systems delivering high-pressure water for rapid response in critical situations.',           features: ['High Pressure', 'IS 908 Spec', 'Industrial Grade', 'Outdoor Ready'], img: u('photo-1576707995936-a6cffe26ef7b') },
  { id: 'sprinkler', title: 'Sprinkler Line',      desc: 'Automatic sprinkler systems designed for immediate suppression — pendant, upright, sidewall & ESFR variants.',             features: ['Auto Activation', 'UL Listed', 'Quick Response', 'Wide Coverage'], img: u('photo-1577678923709-758495cb4497') },
  { id: 'monitors', title: 'Monitors & Machines',  desc: 'Advanced firefighting machinery — remote monitors and mobile platforms for high-volume control.',                          features: ['Remote Op', 'High Throughput', 'Marine Spec', 'Stainless Steel'], img: u('photo-1634468413956-831adf9d5a06') },
  { id: 'foam', title: 'Foam Systems',             desc: 'Specialized foam suppression for flammable liquid fires — proportioning units, foam concentrates, bladder tanks.',          features: ['Class B Fires', 'Tank Protection', 'Dual Agent', 'Petrochem Ready'], img: u('photo-1760781620707-a4be2d0070fe') },
  { id: 'deluge', title: 'Deluge & Valves',        desc: 'Pressure control valves, deluge systems and industrial flow management for hazardous facilities.',                         features: ['Pressure Reducing', 'Globe Valves', 'Stainless Steel', 'Industrial Spec'], img: u('premium_photo-1682146608393-30f525641b36', true) },
  { id: 'dcp', title: 'Dry Chemical Powder',       desc: 'Versatile rapid-response powder systems — mono-ammonium phosphate and sodium bicarbonate based.',                          features: ['Multi-Class', 'Portable', 'Rapid Response', 'Long Shelf Life'], img: u('photo-1625958936686-a9343dc35b5b') },
  { id: 'mist', title: 'Water Mist Systems',       desc: 'Eco-friendly suppression using high-pressure micro-droplet technology — 90% less water, superior cooling.',                features: ['Eco-Friendly', 'Low Damage', 'Marine Approved', 'High Pressure'], img: u('premium_photo-1675303345982-73d7ce3944a3', true) },
  { id: 'gas', title: 'Gaseous Suppression',       desc: 'Clean-agent gas systems for sensitive environments — FM-200, Novec 1230, CO₂ and inert gas solutions.',                    features: ['Clean Agent', 'Data Center', 'No Residue', 'NFPA 2001'], img: u('photo-1580106815433-a5b1d1d53d85') },
  { id: 'alarm', title: 'Fire Alarm Detection',    desc: 'State-of-the-art detection — addressable panels, smoke, heat, beam and aspirating detectors with IoT integration.',         features: ['Addressable', '24/7 Monitor', 'IoT Ready', 'UL/FM Listed'], img: u('premium_photo-1661490162121-41df314e1ef1', true) },
  { id: 'oil', title: 'Oil Tank Fire Systems',     desc: 'Specialized protection for hydrocarbon storage — fixed roof, floating roof and bund area suppression schemes.',             features: ['Tank Farms', 'Refineries', 'Bund Coverage', 'API Compliant'], img: u('premium_photo-1682144333631-eac578433ea1', true) },
  { id: 'special', title: 'Special Applications', desc: 'Tailored systems for unique challenges — kitchen suppression, transformer protection, helipads, dust collectors.',          features: ['Custom Design', 'UL 300 Kitchen', 'Transformer', 'Helipad Foam'], img: u('photo-1575867094974-9e16b6f55360') },
]

// All photos below were searched on Unsplash, then each photo's page was opened to confirm
// what's actually shown matches the product. URLs HEAD-checked HTTP 200.
const PRODUCTS = [
  { tag: 'Bestseller', title: 'Fire Hoses',         cat: 'Equipment',    short: 'Heavy-duty rubber-lined hoses', img: u('premium_photo-1683133357376-ee581f35158c', true) },
  {                    title: 'Fire Pumps',         cat: 'Mechanical',   short: 'Diesel & electric high-flow',   img: u('photo-1560878615-49d7c72df626')                    },
  { tag: 'New',        title: 'Fire Alarms',        cat: 'Electronics',  short: 'UL/FM listed addressable',      img: u('photo-1585367437379-e0b71bb18156')                    },
  {                    title: 'Industrial Valves', cat: 'Mechanical',   short: 'Gate · butterfly · deluge',     img: u('photo-1577678923709-758495cb4497')                    },
  {                    title: 'Sprinklers',        cat: 'Suppression',  short: 'Pendant · upright · ESFR',      img: u('premium_photo-1754251285275-9de8547d082d', true)   },
  { tag: 'Featured',   title: 'Monitors & Nozzles', cat: 'Equipment',    short: 'Remote-controlled cannons',      img: u('photo-1622783089891-ddf18baab338')                    },
]

const INDUSTRIES = [
  { id: 'marine',    icon: 'marine',    title: 'Marine Jetty and Oil Platform', desc: 'Specialized fire safety for marine and port operations. Ensuring secure and compliant environments.' },
  { id: 'offshore',  icon: 'offshore',  title: 'Offshore Oil Platforms',         desc: 'Robust, advanced fire protection for offshore platforms. Tailored to withstand extreme maritime conditions.' },
  { id: 'power',     icon: 'power',     title: 'Electricity and Power Plants',   desc: 'Advanced safety systems for power generation. Protecting critical infrastructure effectively.' },
  { id: 'building',  icon: 'building',  title: 'Building and Construction',      desc: 'Comprehensive fire safety for high-rises, malls and construction sites. NBC-compliant solutions throughout.' },
  { id: 'data',      icon: 'data',      title: 'Data Server Rooms',              desc: 'High-tech clean-agent fire protection for data centres. FM-200 and Novec 1230 systems that protect electronics.' },
  { id: 'airport',   icon: 'airport',   title: 'Airlines and Airports',          desc: 'Aviation-grade fire safety for terminals, hangars and runway zones. ICAO-aligned response systems.' },
  { id: 'tunnel',    icon: 'tunnel',    title: 'Road and Rail Tunnels',          desc: 'Reliable fire protection for tunnel infrastructure. Water mist, deluge and linear heat detection.' },
  { id: 'warehouse', icon: 'warehouse', title: 'Warehouses and Hangars',         desc: 'Large-volume fire safety for logistics hubs and high-piled storage. ESFR sprinklers and in-rack systems.' },
  { id: 'pharma',    icon: 'pharma',    title: 'Pharmaceutical',                 desc: 'Specialized protection for pharmaceutical and clean-room environments. Bespoke detection and suppression.' },
]

const CLIENTS = [
  'TATA','Reliance','Petronet','Oil India','Lodha','HP','K Raheja','ADNOC','IOC','ASRY',
  'BAPCO','BPCL','Delhi Metro','DLF','FACT','Grand Hyatt','Gujarat Gas','GVK',
  'Hiranandani','Jindal','JSW','JW Marriott',
]

const TESTIMONIALS = [
  {
    quote: 'Thanks to Sentinel, I am now assured that my buildings are well-prepared for fire outbursts. Their attention to detail is unmatched.',
    name: 'R. Krishnan',
    role: 'Director · Real Estate Group',
    company: 'Mumbai · India',
    industry: 'Building & Construction',
    img: u('photo-1576707995936-a6cffe26ef7b'),
  },
  {
    quote: 'They installed the system effectively and even recommended additional fire-fighting upgrades for our factory. True partners, not just vendors.',
    name: 'Anita Mehta',
    role: 'Plant Head · Manufacturing',
    company: 'Patancheru · Telangana',
    industry: 'Manufacturing',
    img: u('photo-1634468413956-831adf9d5a06'),
  },
  {
    quote: 'Twenty years of collaboration with Sentinel has taken this burden off our shoulders entirely. We sleep better knowing they are on watch.',
    name: 'Vivek Rao',
    role: 'IT Operations Head',
    company: 'Software Co. · Hyderabad',
    industry: 'Data Centres',
    img: u('photo-1575867094974-9e16b6f55360'),
  },
]

export default function Home() {
  const [solIdx, setSolIdx] = useState(0)
  const activeSol = SOLUTIONS[solIdx]

  // Rotate hero background every 2s
  const [heroIdx, setHeroIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setHeroIdx(i => (i + 1) % HERO_IMGS.length)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  // Testimonial carousel — auto-rotate every 6s
  const [testIdx, setTestIdx] = useState(0)
  const activeTest = TESTIMONIALS[testIdx]
  useEffect(() => {
    const id = setInterval(() => {
      setTestIdx(i => (i + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])
  const prevTest = () => setTestIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const nextTest = () => setTestIdx(i => (i + 1) % TESTIMONIALS.length)

  // Scroll-stagger refs for card grids
  const [solGridRef, solGridVisible]   = useReveal()
  const [prodBentoRef, prodBentoVisible] = useReveal()
  const [indGridRef, indGridVisible]   = useReveal()
  const [whyGridRef, whyGridVisible]   = useReveal()
  const [blogGridRef, blogGridVisible] = useReveal()

  return (
    <>
      {/* HERO — clean bg image, text on LEFT, simple panel on RIGHT */}
      <section className="hero">
        <div className="hero__bg">
          {HERO_IMGS.map((h, i) => (
            <img
              key={h.id}
              src={heroImg(h)}
              alt=""
              className={`hero__bg-img ${i === heroIdx ? 'is-active' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchpriority={i === 0 ? 'high' : 'auto'}
            />
          ))}
          <div className="hero__bg-tint"></div>
        </div>
        <div className="hero__progress">
          {HERO_IMGS.map((_, i) => (
            <span key={i} className={i === heroIdx ? 'is-active' : ''}></span>
          ))}
        </div>

        <div className="container hero__inner">
          {/* LEFT — text on image */}
          <div className="hero__text">
            <span className="hero__eyebrow">Est. 1965 · Madhapur, Hyderabad</span>
            <h1 className="hero__title">
              Pioneering Fire Safety<br />
              <em>for over six decades.</em>
            </h1>
            <p className="hero__lead">
              ISO 9001:2015 certified manufacturer of fire-fighting solutions, products and services
              trusted by industry leaders across 50+ countries.
            </p>
            <div className="hero__cta">
              <Link to="/products" className="btn btn--primary">Explore Products <span className="arr">→</span></Link>
              <Link to="/contact" className="btn btn--line">Get in Touch</Link>
            </div>
          </div>

          {/* RIGHT — Featured Project Spotlight card */}
          <aside className="hero__spot">
            <div className="hsp__media">
              <img
                src="https://plus.unsplash.com/premium_photo-1683133357376-ee581f35158c?w=900&h=600&fit=crop&q=80&auto=format"
                alt="Featured project"
              />
              <span className="hsp__live"><span className="hsp__pulse"></span> Live Project</span>
              <span className="hsp__year">2026</span>
            </div>

            <div className="hsp__body">
              <span className="hsp__label">Featured Site · Refinery</span>
              <h3 className="hsp__title">BPCL Foam Suppression</h3>
              <p className="hsp__loc">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>
                Patancheru · Telangana, India
              </p>

              <div className="hsp__stats">
                <div className="hsp__stat">
                  <strong>14</strong>
                  <span>Pumps</span>
                </div>
                <div className="hsp__stat">
                  <strong>240</strong>
                  <span>Sprinkler heads</span>
                </div>
                <div className="hsp__stat">
                  <strong>60+</strong>
                  <span>Hose lines</span>
                </div>
                <div className="hsp__stat">
                  <strong>20</strong>
                  <span>Acres covered</span>
                </div>
              </div>

              <Link to="/industries" className="hsp__cta">
                View Case Study
                <span className="hsp__arr">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* TRUSTED CLIENTS — MARQUEE */}
      <section className="trusted">
        <div className="container">
          <p className="trusted__label">Trusted by 1 Million+ industry leaders worldwide</p>
        </div>
        <div className="marquee">
          <div className="marquee__track">
            {CLIENTS.concat(CLIENTS).map((c, i) => (
              <span key={i} className="marquee__item">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS — INTERACTIVE SHOWCASE */}
      <section className="section sol-showcase" id="solutions">
        <div className="container">
          <Reveal className="section__head sol-showcase__head">
            <div>
              <span className="eyebrow">Our Solutions</span>
              <h2 className="section__title">End-to-End <span className="text-orange">Fire Safety</span> Solutions</h2>
            </div>
            <p className="sol-showcase__lead">Twelve flagship solutions engineered for every environment. Hover any solution to explore.</p>
          </Reveal>

          <div className="sol-showcase__grid">
            {/* LEFT — solution list */}
            <ul
              ref={solGridRef}
              className={`sol-list reveal-stagger ${solGridVisible ? 'is-visible' : ''}`}
            >
              {SOLUTIONS.map((s, i) => (
                <li
                  key={s.id}
                  className={`sol-item ${i === solIdx ? 'sol-item--active' : ''}`}
                  onMouseEnter={() => setSolIdx(i)}
                  onClick={() => setSolIdx(i)}
                >
                  <span className="sol-item__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sol-item__title">{s.title}</span>
                  <span className="sol-item__arrow">→</span>
                </li>
              ))}
            </ul>

            {/* RIGHT — featured display */}
            <div className="sol-feature">
              <div className="sol-feature__media" key={activeSol.id}>
                <img src={activeSol.img} alt={activeSol.title} />
                <div className="sol-feature__chip">
                  Solution · {String(solIdx + 1).padStart(2, '0')}
                </div>
              </div>
              <div className="sol-feature__body">
                <h3 className="sol-feature__title">{activeSol.title}</h3>
                <p className="sol-feature__desc">{activeSol.desc}</p>
                <ul className="sol-feature__features">
                  {activeSol.features.map(f => (
                    <li key={f}><span className="sf-dot"></span>{f}</li>
                  ))}
                </ul>
                <Link to="/solutions" className="btn btn--primary sol-feature__cta">
                  Explore {activeSol.title} <span className="arr">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT — CASCADING SEQUENTIAL REVEAL */}
      <section className="section about" id="about">
        <div className="container about__grid">
          <Reveal className="about__visual" delay={0}>
            <div className="about-img">
              <img src={ai('professional fire safety engineering team inspecting industrial equipment, factory background, orange uniforms, teamwork', { w: 900, h: 900, seed: 2 })} alt="Sentinel Fire Protection" />
            </div>
            <div className="about-badge">
              <strong>60+</strong>
              <span>Years of Trust</span>
            </div>
            <div className="about-floater">
              <div className="floater-icon">
                <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" fill="none" /></svg>
              </div>
              <div><strong>ISO 9001:2015</strong><span>Quality Certified</span></div>
            </div>
          </Reveal>
          <div className="about__content">
            <Reveal as="span" className="eyebrow" delay={300}>About Sentinel</Reveal>
            <Reveal as="h2" className="section__title" delay={500}>
              Six Decades of <span className="text-orange">Pioneering</span> Fire Safety Excellence
            </Reveal>
            <Reveal as="p" delay={700}>
              Sentinel Fire Protection Industries is an <strong>ISO 9001:2015 certified</strong> fire-fighting and fire safety equipment manufacturer with an extensive intercontinental supply chain and a complete portfolio of fire rescue and safeguard products.
            </Reveal>
            <Reveal as="p" delay={900}>
              As a member of the <strong>National Fire Protection Association</strong>, our products carry approvals from ISI, UL, FM, VdS, LPCB, and GL — adhering to BIS, EN, and NFPA standards.
            </Reveal>
            <Reveal as="ul" className="about__list" delay={1100}>
              <li><span className="check"></span>Premium-class fire-fighting devices</li>
              <li><span className="check"></span>Customizable, industry-specific solutions</li>
              <li><span className="check"></span>State-of-the-art technology integration</li>
              <li><span className="check"></span>Worldwide supply & service network</li>
            </Reveal>
            <Reveal delay={1300}>
              <Link to="/about" className="btn btn--primary">Know More About Us</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS — ORANGE BAND */}
      <section className="stats">
        <div className="container stats__grid">
          <Reveal className="stat" delay={0}><Counter end={60} /><span className="plus">+</span><p>Years of Experience</p></Reveal>
          <Reveal className="stat" delay={150}><Counter end={1} /><span className="plus">M+</span><p>Happy Customers</p></Reveal>
          <Reveal className="stat" delay={300}><Counter end={100} /><span className="plus">M+</span><p>Products Sold</p></Reveal>
          <Reveal className="stat" delay={450}><Counter end={50} /><span className="plus">+</span><p>Countries Served</p></Reveal>
        </div>
      </section>

      {/* PRODUCTS — BENTO LAYOUT */}
      <section className="section prod-bento-section" id="products">
        <div className="container">
          <Reveal className="section__head sol-showcase__head">
            <div>
              <span className="eyebrow">Our Products</span>
              <h2 className="section__title">Premium Fire <span className="text-orange">Equipment</span> Catalogue</h2>
            </div>
            <p className="sol-showcase__lead">
              100 Million+ products delivered worldwide. Every piece engineered for reliability and
              certified to global standards.
            </p>
          </Reveal>

          <div
            ref={prodBentoRef}
            className={`prod-bento reveal-stagger ${prodBentoVisible ? 'is-visible' : ''}`}
          >
            {PRODUCTS.map((p, i) => (
              <Link key={p.title} to="/products" className={`pb pb--${i + 1}`}>
                <div className="pb__img">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <div className="pb__overlay"></div>

                {p.tag && <span className="pb__tag">{p.tag}</span>}

                <div className="pb__body">
                  <span className="pb__cat">{p.cat}</span>
                  <h3 className="pb__title">{p.title}</h3>
                  <p className="pb__short">{p.short}</p>
                  <span className="pb__cta">
                    View Details <span className="pb__arr">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="prod-bento-foot">
            <p>Browse our complete catalogue of <strong>12 product categories</strong> with hundreds of variants.</p>
            <Link to="/products" className="btn btn--primary">View Full Catalogue <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES — DARK CARDS WITH HOVER-TO-WHITE FLIP */}
      <section className="section ind-dark" id="industries">
        <div className="ind-dark__bg"></div>
        <div className="container">
          <Reveal className="ind-dark__head">
            <span className="eyebrow eyebrow--light">Industries We Serve</span>
            <h2 className="section__title">Protecting Every Sector That Matters</h2>
          </Reveal>

          <div
            ref={indGridRef}
            className={`ind-dark__grid reveal-stagger ${indGridVisible ? 'is-visible' : ''}`}
          >
            {INDUSTRIES.map(ind => (
              <Link key={ind.id} to="/industries" className="idc">
                <IndustryIcon name={ind.icon} className="idc__icon" />
                <h3 className="idc__title">{ind.title}</h3>
                <p className="idc__desc">{ind.desc}</p>
                <span className="idc__arr" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — CASCADING SEQUENTIAL REVEAL */}
      <section className="section why">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">Why Sentinel</span>
            <h2 className="section__title">Four Pillars That Set Us <span className="text-orange">Apart</span></h2>
          </Reveal>
          <div className="why__grid">
            {[
              { n: '01', t: 'High-Quality Service', d: 'Six decades of premium-class fire-fighting devices speak for our craftsmanship.' },
              { n: '02', t: 'Expert Team', d: 'Certified professionals offering customizable, end-to-end safety solutions.' },
              { n: '03', t: 'State-of-the-Art Tech', d: 'Advanced integration from monitors to self-acting smart sprinklers.' },
              { n: '04', t: 'Trade-Specific Personalization', d: 'Industry-tailored protection based on your materials, machinery & risk profile.' },
            ].map((w, i) => (
              <Reveal key={w.n} className="why-card" delay={i * 250}>
                <div className="why-num">{w.n}</div>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT VOICES — EDITORIAL CAROUSEL */}
      <section className="section voices">
        <div className="container">
          <div className="voices__head">
            <span className="eyebrow">— Client Voices</span>
            <h2 className="voices__title">
              The voices behind <em>our work</em>
            </h2>
            <span className="voices__count">
              <strong>{String(testIdx + 1).padStart(2, '0')}</strong> / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
          </div>

          <div className="voices__stage" key={activeTest.name}>
            <span className="voices__industry">{activeTest.industry}</span>
            <span className="voices__mark" aria-hidden="true">“</span>

            <blockquote className="voices__quote">
              {activeTest.quote}
            </blockquote>

            <span className="voices__rule" aria-hidden="true"></span>

            <div className="voices__attribution">
              <h4>{activeTest.name}</h4>
              <p>{activeTest.role}</p>
              <p className="voices__company">{activeTest.company}</p>
            </div>

            <div className="voices__rating">
              <span>★ ★ ★ ★ ★</span>
              <small>Verified partner since 2005</small>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="voices__nav">
            <button className="voices__btn" onClick={prevTest} aria-label="Previous">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>

            <div className="voices__dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={i === testIdx ? 'is-active' : ''}
                  onClick={() => setTestIdx(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button className="voices__btn" onClick={nextTest} aria-label="Next">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>

          {/* TRUSTED-BY BAND */}
          <div className="voices__trust">
            <span className="voices__trust-label">As trusted by</span>
            <span className="voices__trust-list">
              TATA &nbsp;·&nbsp; RELIANCE &nbsp;·&nbsp; ADNOC &nbsp;·&nbsp; IOC &nbsp;·&nbsp; BPCL &nbsp;·&nbsp; LODHA &nbsp;·&nbsp; DELHI METRO &nbsp;·&nbsp; JSW
            </span>
          </div>
        </div>
      </section>

      {/* MEDIA / BLOG — FEATURE + TWO */}
      <section className="section blog" id="blog">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">Media & Blogs</span>
            <h2 className="section__title">From Our <span className="text-orange">Newsroom</span></h2>
          </Reveal>
          <div
            ref={blogGridRef}
            className={`blog__layout reveal-stagger ${blogGridVisible ? 'is-visible' : ''}`}
          >
            <article className="b-feat">
              <div className="b-feat__img">
                <img src={ai('futuristic firefighting robot LUF tracked vehicle with mist hose at industrial fire scene, advanced technology', { w: 1200, h: 800, seed: 31 })} alt="LUF Robots" />
              </div>
              <div className="b-feat__body">
                <span className="b-card__cat">Featured · Innovation</span>
                <h3>Sentinel LUF Robots & Mist Hose Demonstration</h3>
                <p>Live demonstration of next-gen firefighting robots and high-pressure mist hose technology that are redefining urban fire response capabilities.</p>
                <a href="#" className="cat-card__link">Read full article →</a>
              </div>
            </article>
            <div className="b-mini-list">
              {[
                { cat: 'Event', t: 'National Fire Service Day Celebrations', d: 'Honoring the brave firefighters who safeguard our nation, every single day.', img: ai('proud firefighter team in formal uniform standing salute, ceremony', { w: 600, h: 400, seed: 32 }) },
                { cat: 'Awards', t: 'Safe India Hero Plus Awards 2025', d: 'Sentinel recognized for outstanding contribution to industrial fire safety.', img: ai('golden trophy award on stage with spotlight, fire safety achievement', { w: 600, h: 400, seed: 33 }) },
                { cat: 'Insight', t: 'Why Fire Incidents Are Rising', d: 'Causes, prevention strategies and how proactive systems save lives & assets.', img: ai('firefighter examining smoke and flames at industrial site, dramatic', { w: 600, h: 400, seed: 34 }) },
              ].map(b => (
                <article key={b.t} className="b-mini">
                  <img src={b.img} alt={b.t} loading="lazy" />
                  <div>
                    <span className="b-card__cat">{b.cat}</span>
                    <h4>{b.t}</h4>
                    <p>{b.d}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA — MINIMAL & CREATIVE */}
      <section className="cta-min">
        <Reveal className="cta-min__inner">
          <span className="cta-min__star" aria-hidden="true">✸</span>

          <h2 className="cta-min__title">
            Ready to <em>safeguard</em><br />your premises?
          </h2>

          <span className="cta-min__rule" aria-hidden="true"></span>

          <div className="cta-min__row">
            <Link to="/contact" className="cta-min__btn">
              <span className="cta-min__btn-circle">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </span>
              <span className="cta-min__btn-text">
                <strong>Get a free site survey</strong>
                <small>Engineer visit · No obligation</small>
              </span>
            </Link>

            <span className="cta-min__or">or</span>

            <a href="tel:04043511500" className="cta-min__tel">
              <small>Speak to us directly</small>
              <strong>040 4351 1500</strong>
            </a>
          </div>
        </Reveal>
      </section>

      {/* CONTACT — split form */}
      <section className="ct-form-sec">
        <div className="container ct-form-sec__grid">

          {/* LEFT — info column */}
          <Reveal className="ct-info">
            <span className="eyebrow">— Get In Touch</span>
            <h2 className="ct-info__title">
              Let's talk <em>fire safety.</em>
            </h2>
            <p className="ct-info__lead">
              Whether you need a quote, a free site survey, or just have a question — our
              team typically responds within 24 hours.
            </p>

            <ul className="ct-info__list">
              <li>
                <span className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>
                </span>
                <div>
                  <strong>Visit Us</strong>
                  Plot 24, HITEC Square, Madhapur,<br />
                  Hyderabad – 500 085
                </div>
              </li>
              <li>
                <span className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.3 1l-2.2 2.3z"/></svg>
                </span>
                <div>
                  <strong>Call Us</strong>
                  <a href="tel:04043511500">040 4351 1500</a> &nbsp;·&nbsp; <a href="tel:04043511501">040 4351 1501</a><br />
                  Mon – Sat · 9 AM – 6 PM
                </div>
              </li>
              <li>
                <span className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>
                </span>
                <div>
                  <strong>Email Us</strong>
                  <a href="mailto:info@sentinelfire.in">info@sentinelfire.in</a><br />
                  We reply within 24 hours
                </div>
              </li>
            </ul>

            <div className="ct-info__live">
              <span className="ct-info__dot" aria-hidden="true"></span>
              Currently online — average reply time <strong>under 4 hours</strong>
            </div>
          </Reveal>

          {/* RIGHT — form */}
          <Reveal
            as="form"
            delay={200}
            className="ct-form"
            onSubmit={(e) => {
              e.preventDefault()
              e.target.reset()
              alert('Thanks — your message has been received. Our team will respond shortly.')
            }}
          >
            <header className="ct-form__head">
              <h3>Send a message</h3>
              <span>Fill the form — we'll get back within a day.</span>
            </header>

            <div className="ct-form__row">
              <div className="ct-form__field">
                <label>Full name</label>
                <input type="text" required placeholder="e.g. R. Krishnan" />
              </div>
              <div className="ct-form__field">
                <label>Email</label>
                <input type="email" required placeholder="you@company.com" />
              </div>
            </div>

            <div className="ct-form__row">
              <div className="ct-form__field">
                <label>Phone</label>
                <input type="tel" required placeholder="+91 ..." />
              </div>
              <div className="ct-form__field">
                <label>Subject</label>
                <select required defaultValue="">
                  <option value="" disabled>Choose one</option>
                  <option>Site Survey</option>
                  <option>Solution Enquiry</option>
                  <option>Product Quote</option>
                  <option>Service / AMC</option>
                  <option>Distribution</option>
                  <option>Emergency Response</option>
                </select>
              </div>
            </div>

            <div className="ct-form__field">
              <label>Message</label>
              <textarea
                required
                rows="5"
                placeholder="Tell us about your facility, your timeline, and what you need protected..."
              />
            </div>

            <div className="ct-form__foot">
              <label className="ct-form__check">
                <input type="checkbox" required />
                <span>I agree to be contacted by Sentinel about this enquiry.</span>
              </label>

              <button type="submit" className="ct-form__btn">
                Send Message
                <span className="ct-form__arr">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Counter from '../components/Counter.jsx'

const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=1200&h=900&fit=crop&q=80&auto=format`

const JOURNEY = [
  { year: '1965', title: 'Founded',         desc: 'Established in Mumbai with a single product line — fire hoses for industrial use.' },
  { year: '1985', title: 'Pan-India Reach', desc: 'Opened Delhi, Bangalore and regional offices. Product portfolio expanded 4×.' },
  { year: '2002', title: 'Global Exports',  desc: 'Began exporting to Middle Eastern refineries — ADNOC, BAPCO, BPCL.' },
  { year: '2018', title: 'Smart Tech',      desc: 'Integrated IoT-ready alarm panels and remote-monitored gaseous suppression.' },
  { year: '2026', title: 'Today',           desc: '1M+ customers, 100M+ products delivered, presence in 50+ countries.' },
]

const PRINCIPLES = [
  {
    n: '01',
    label: 'Mission',
    title: 'Protect what matters most.',
    desc: 'Deliver world-class fire-fighting solutions that protect lives, assets and the environment — through engineering excellence and uncompromising quality.',
  },
  {
    n: '02',
    label: 'Vision',
    title: 'The trusted standard for fire safety.',
    desc: 'Be the most trusted name in global fire safety — pioneering innovation, setting industry standards and saving more lives every single year.',
  },
  {
    n: '03',
    label: 'Values',
    title: 'Integrity. Innovation. Excellence.',
    desc: 'Four pillars guide every product and partnership: integrity, innovation, customer-centricity and operational excellence — held to without compromise.',
  },
]

const CERTS = [
  { code: 'ISO',  name: 'ISO 9001:2015',     scope: 'Quality Management' },
  { code: 'NFPA', name: 'NFPA Member',       scope: 'Standards Authority' },
  { code: 'UL',   name: 'UL Listed',         scope: 'Equipment Approval' },
  { code: 'FM',   name: 'FM Approved',       scope: 'Fire Protection Spec' },
  { code: 'LPCB', name: 'LPCB Certified',    scope: 'Loss Prevention' },
  { code: 'BIS',  name: 'BIS · ISI',         scope: 'India Standards' },
  { code: 'EN',   name: 'EN Compliant',      scope: 'European Norms' },
  { code: 'VdS',  name: 'VdS Approved',      scope: 'German Certification' },
]

export default function About() {
  return (
    <>
      {/* ===== BANNER ===== */}
      <section className="ab-banner">
        <div className="ab-banner__bg" aria-hidden="true"></div>
        <div className="container ab-banner__inner">
          <Reveal as="span" className="ab-banner__chip" delay={0}>
            <span className="ab-banner__chip-dot"></span>
            Est. 1965 · Madhapur, Hyderabad
          </Reveal>
          <Reveal as="h1" className="ab-banner__title" delay={200}>
            Six decades.<br />
            <em>One mission.</em>
          </Reveal>
          <Reveal as="p" className="ab-banner__lead" delay={400}>
            Engineering fire-safety solutions for the world's most demanding facilities — from
            offshore oil platforms to pharmaceutical clean rooms.
          </Reveal>
          <Reveal className="ab-banner__crumb" delay={600}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Company</span>
          </Reveal>
        </div>
      </section>

      {/* ===== INTRO QUOTE ===== */}
      <section className="ab-intro">
        <div className="container">
          <Reveal className="ab-intro__inner">
            <span className="ab-intro__mark" aria-hidden="true">"</span>
            <blockquote className="ab-intro__quote">
              We don't just sell fire-fighting equipment.
              <br />
              We build trust between you and what comes next.
            </blockquote>
            <div className="ab-intro__signature">
              <span className="ab-intro__line"></span>
              <div>
                <strong>Sentinel Fire Solutions</strong>
                <span>Pvt. Ltd. · Hyderabad</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== STORY — EDITORIAL SPLIT ===== */}
      <section className="ab-story">
        <div className="container ab-story__grid">
          <Reveal className="ab-story__visual" delay={0}>
            <div className="ab-story__img">
              <img src={u('photo-1576707995936-a6cffe26ef7b')} alt="Sentinel team" />
            </div>
            <div className="ab-story__badge">
              <strong>60<small>+</small></strong>
              <span>Years of trust</span>
            </div>
            <div className="ab-story__caption">
              Field engineers at a refinery installation, Patancheru — 2025.
            </div>
          </Reveal>

          <div className="ab-story__body">
            <Reveal as="span" className="eyebrow" delay={200}>— Our Story</Reveal>
            <Reveal as="h2" className="ab-story__title" delay={350}>
              From a single hose to <em>protecting a million sites.</em>
            </Reveal>
            <Reveal as="p" delay={500}>
              Sentinel Fire Solutions started in 1965 with a single mission: build fire-fighting
              equipment that doesn't fail. We were a small workshop in Mumbai then, manufacturing
              one product — a heavy-duty rubber-lined fire hose.
            </Reveal>
            <Reveal as="p" delay={650}>
              Six decades later, we are an <strong>ISO 9001:2015 certified</strong> manufacturer
              with offices in Hyderabad, Delhi and Bangalore, a state-of-the-art factory in
              Patancheru, and a footprint across <strong>50+ countries</strong>.
            </Reveal>
            <Reveal as="p" delay={800}>
              Our products carry approvals from ISI, UL, FM, VdS, LPCB, and GL — adhering to BIS,
              EN, and NFPA standards. As a member of the <strong>National Fire Protection
              Association</strong>, we help shape the standards we follow.
            </Reveal>
            <Reveal className="ab-story__highlights" delay={950}>
              <div>
                <strong>1M+</strong>
                <span>Customers protected</span>
              </div>
              <div>
                <strong>100M+</strong>
                <span>Products delivered</span>
              </div>
              <div>
                <strong>9</strong>
                <span>Industry sectors</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== NUMBERS BAND ===== */}
      <section className="ab-numbers">
        <div className="container ab-numbers__inner">
          <Reveal as="span" className="ab-numbers__label" delay={0}>By the numbers</Reveal>
          <div className="ab-numbers__grid">
            {[
              { n: 60,  s: '+',  t: 'Years of expertise' },
              { n: 1,   s: 'M+', t: 'Happy customers' },
              { n: 100, s: 'M+', t: 'Products delivered' },
              { n: 50,  s: '+',  t: 'Countries served' },
              { n: 9,   s: '',   t: 'Industry sectors' },
              { n: 24,  s: '/7', t: 'Response support' },
            ].map((x, i) => (
              <Reveal key={x.t} className="ab-num" delay={i * 100}>
                <div className="ab-num__top">
                  <Counter end={x.n} />
                  <span className="ab-num__suf">{x.s}</span>
                </div>
                <span className="ab-num__t">{x.t}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOURNEY TIMELINE ===== */}
      <section className="ab-journey">
        <div className="container">
          <Reveal className="ab-journey__head">
            <span className="eyebrow">— The Journey</span>
            <h2 className="ab-journey__title">
              Six decades of <em>milestones.</em>
            </h2>
          </Reveal>

          <div className="ab-journey__track">
            <div className="ab-journey__line"></div>
            {JOURNEY.map((m, i) => (
              <Reveal key={m.year} className="ab-jm" delay={i * 200}>
                <span className="ab-jm__dot"></span>
                <span className="ab-jm__year">{m.year}</span>
                <h4 className="ab-jm__title">{m.title}</h4>
                <p className="ab-jm__desc">{m.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRINCIPLES (Mission · Vision · Values) ===== */}
      <section className="ab-principles">
        <div className="container">
          <Reveal className="ab-principles__head">
            <span className="eyebrow">— What Drives Us</span>
            <h2 className="ab-principles__title">
              Three principles. Held to <em>without compromise.</em>
            </h2>
          </Reveal>

          <div className="ab-principles__grid">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} className="ab-prin" delay={i * 250}>
                <span className="ab-prin__num">{p.n}</span>
                <span className="ab-prin__label">{p.label}</span>
                <h3 className="ab-prin__title">{p.title}</h3>
                <p className="ab-prin__desc">{p.desc}</p>
                <span className="ab-prin__line"></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== APPROVALS ===== */}
      <section className="ab-approvals">
        <div className="container">
          <Reveal className="ab-approvals__head">
            <span className="eyebrow">— Approvals & Compliance</span>
            <h2 className="ab-approvals__title">
              Certified to <em>global standards.</em>
            </h2>
            <p className="ab-approvals__lead">
              Our products are tested, approved and certified by the most respected authorities in
              fire-safety engineering across India, Europe and North America.
            </p>
          </Reveal>

          <div className="ab-approvals__grid">
            {CERTS.map((c, i) => (
              <Reveal key={c.code} className="ab-cert" delay={i * 60}>
                <span className="ab-cert__code">{c.code}</span>
                <strong className="ab-cert__name">{c.name}</strong>
                <span className="ab-cert__scope">{c.scope}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="ab-cta">
        <Reveal className="container ab-cta__inner">
          <span className="ab-cta__star" aria-hidden="true">✸</span>
          <h2 className="ab-cta__title">
            Build with the standard for <em>fire safety.</em>
          </h2>
          <p className="ab-cta__sub">Become a partner. Become a customer. Or just say hello.</p>
          <div className="ab-cta__row">
            <Link to="/contact" className="ab-cta__btn">
              <span className="ab-cta__btn-circle">→</span>
              Start a conversation
            </Link>
            <a href="tel:04043511500" className="ab-cta__tel">
              <small>Or call us</small>
              <strong>040 4351 1500</strong>
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}

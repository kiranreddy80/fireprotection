import { Link } from 'react-router-dom'

// Verified Unsplash photos. Each one's content was confirmed via the photo's page.
// p=true uses plus.unsplash.com (premium).
const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=900&h=700&fit=crop&q=80&auto=format`

const SYSTEMS = [
  { id: 'wet',       title: 'Wet Riser Systems',       tagline: 'Always charged',     desc: 'Permanently water-filled vertical pipes for instant firefighting access on every floor of high-rise buildings.',  img: u('premium_photo-1661904482365-67d592410354', true), specs: [{ k: 'Pressure', v: '7 bar' }, { k: 'Pipe', v: 'GI/MS' }, { k: 'Standard', v: 'IS 3844' }] },
  { id: 'dry',       title: 'Dry Riser Systems',       tagline: 'Brigade ready',      desc: 'Empty riser pipes charged on-demand by fire brigade pumps — ideal for unheated buildings & car parks.',           img: u('photo-1538474705339-e87de81450e8'),                  specs: [{ k: 'Inlet', v: 'Breeching' }, { k: 'Heights', v: 'Up to 60 m' }, { k: 'Standard', v: 'BS 9990' }] },
  { id: 'wet-pipe',  title: 'Wet Pipe Sprinkler',      tagline: 'Always armed',       desc: 'Most reliable automatic sprinkler system with pressurized water lines — instant suppression on heat activation.',  img: u('premium_photo-1754251285275-9de8547d082d', true), specs: [{ k: 'Response', v: '< 60 sec' }, { k: 'Heads', v: 'UL Listed' }, { k: 'Standard', v: 'NFPA 13' }] },
  { id: 'preaction', title: 'Pre-Action System',       tagline: 'Double-interlock',   desc: 'Two-stage activation prevents accidental discharge — perfect for museums, archives and data halls.',               img: u('photo-1580106815433-a5b1d1d53d85'),                  specs: [{ k: 'Logic', v: 'Dual Lock' }, { k: 'Protection', v: 'Critical Assets' }, { k: 'Standard', v: 'NFPA 13' }] },
  { id: 'deluge',    title: 'Deluge System',           tagline: 'Total flood',        desc: 'Open-head sprinklers flooding entire zones simultaneously for high-hazard storage and transformer yards.',           img: u('photo-1760781620707-a4be2d0070fe'),                  specs: [{ k: 'Activation', v: 'Detection' }, { k: 'Coverage', v: 'Total Zone' }, { k: 'Standard', v: 'NFPA 15' }] },
  { id: 'co2',       title: 'CO₂ Suppression System',  tagline: 'Oxygen out',         desc: 'High-pressure CO₂ inundation for engine rooms, paint booths and electrical rooms — leaves zero residue.',          img: u('premium_photo-1723856434349-f6698e6ff04f', true), specs: [{ k: 'Agent', v: 'CO₂' }, { k: 'Discharge', v: '< 60 sec' }, { k: 'Standard', v: 'NFPA 12' }] },
  { id: 'fm200',     title: 'FM-200 / Novec 1230',     tagline: 'Clean agent',        desc: 'Inert clean-agent suppression that protects sensitive electronics and human-occupied spaces.',                       img: u('premium_photo-1741006915165-8adf34922926', true), specs: [{ k: 'Agent', v: 'HFC-227ea' }, { k: 'Concentration', v: '7%' }, { k: 'Standard', v: 'NFPA 2001' }] },
  { id: 'kitchen',   title: 'Kitchen Hood Suppression',tagline: 'Wet-chemical',       desc: 'UL-300 compliant pre-engineered systems for commercial kitchens — saponification on grease fires.',                  img: u('premium_photo-1723823036427-b19e6d270bb6', true), specs: [{ k: 'Standard', v: 'UL 300' }, { k: 'Agent', v: 'Wet Chem' }, { k: 'Coverage', v: 'Hood + Duct' }] },
]

export default function Systems() {
  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>Engineered <span className="text-gradient">Fire Systems</span></h1>
          <p>Complete fire-protection systems — designed, supplied, installed and serviced end-to-end.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>Systems</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sys-grid">
            {SYSTEMS.map((s, i) => (
              <article key={s.id} className="sys-card">
                <div className="sys-card__img">
                  <img src={s.img} alt={s.title} loading="lazy" />
                  <span className="sys-card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="sys-card__body">
                  <span className="sys-card__tag">{s.tagline}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="sys-card__specs">
                    {s.specs.map(sp => (
                      <li key={sp.k}>
                        <span>{sp.k}</span>
                        <strong>{sp.v}</strong>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="cat-card__link">Request Design →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container cta-strip__inner">
          <div>
            <h2>Need a turnkey fire system installation?</h2>
            <p>From design and supply to installation and AMC — we deliver end-to-end.</p>
          </div>
          <div className="cta-strip__btns">
            <Link to="/contact" className="btn btn--white">Request Site Survey</Link>
          </div>
        </div>
      </section>
    </>
  )
}

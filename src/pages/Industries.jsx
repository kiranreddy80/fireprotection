import { Link } from 'react-router-dom'

// Verified Unsplash photos. Each photo's content was opened on Unsplash and confirmed
// to actually match the industry. p=true means premium (plus.unsplash.com).
const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=900&h=600&fit=crop&q=80&auto=format`

const INDUSTRIES = [
  { id: 'marine',    emoji: '⚓',  title: 'Marine Jetty & Oil Platform', desc: 'Specialized fire safety for marine and port operations. Saltwater-resistant, IMO-compliant systems for jetties, terminals and dockyards.',                       img: u('premium_photo-1764687715568-97042ac14dab', true), stats: ['IMO Compliant', 'Saltwater Resistant', '24/7 Ops'] },
  { id: 'offshore',  emoji: '🛢️', title: 'Offshore Oil Platforms',     desc: 'Robust, advanced fire protection engineered for offshore platforms — gas detection, foam systems and explosion-proof alarms for high-risk environments.',           img: u('premium_photo-1661963273587-85900421377f', true), stats: ['Ex-Proof', 'Gas Detection', 'High Hazard'] },
  { id: 'power',     emoji: '⚡',  title: 'Electricity & Power Plants',  desc: 'Advanced safety for power generation. Transformer protection, cable galleries, turbine halls — gaseous and water-mist solutions tailored for electrical environments.', img: u('premium_photo-1682129498557-958a92f1c0b4', true), stats: ['Transformer Safe', 'Mist Tech', 'Critical Infra'] },
  { id: 'building',  emoji: '🏗️', title: 'Building & Construction',     desc: 'Comprehensive fire safety for high-rises, malls, residential complexes and construction sites — from sprinklers to dry risers and standpipes.',                       img: u('premium_photo-1681691912442-68c4179c530c', true), stats: ['NBC Compliant', 'High-Rise Ready', 'Code Certified'] },
  { id: 'data',      emoji: '🖥️', title: 'Data Server Rooms',          desc: 'High-tech clean-agent fire protection for data centres. FM-200, Novec 1230 and inert-gas systems that suppress fire without damaging electronics.',                  img: u('premium_photo-1683134229698-0b46253b780d', true), stats: ['Clean Agent', 'Zero Residue', 'IT-Safe'] },
  { id: 'airport',   emoji: '✈️', title: 'Airlines & Airports',         desc: 'Aviation-grade fire safety for terminals, hangars, runway zones, fuel farms and maintenance bays. ICAO-aligned response systems.',                                  img: u('premium_photo-1661963747336-44ac33c19145', true), stats: ['ICAO Ready', 'Hangar Foam', 'Runway Spec'] },
  { id: 'tunnel',    emoji: '🚇', title: 'Road & Rail Tunnels',         desc: 'Reliable fire protection for tunnel infrastructure — water mist, deluge curtains, smoke evacuation and linear heat detection along the entire length.',             img: u('premium_photo-1681400249470-3a8a3787ad6d', true), stats: ['Linear Detection', 'Smoke Vent', 'Mist Tech'] },
  { id: 'warehouse', emoji: '🏬', title: 'Warehouses & Hangars',        desc: 'Large-volume fire safety for logistics hubs, hangars and high-piled storage — ESFR sprinklers, in-rack systems and foam suppression.',                              img: u('premium_photo-1681426730828-bfee2d13861d', true), stats: ['ESFR', 'In-Rack', 'High Piled'] },
  { id: 'pharma',    emoji: '💊', title: 'Pharmaceutical',              desc: 'Specialized protection for pharmaceutical and clean-room environments. Solvent storage, blending halls, chromatography rooms — bespoke detection and suppression.',  img: u('premium_photo-1661436527731-8f494a3b66f7', true), stats: ['Clean Room', 'Solvent-Safe', 'GMP'] },
]

export default function Industries() {
  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>Industries We <span className="text-gradient">Protect</span></h1>
          <p>Specialised fire protection engineered for the realities of every environment — from marine jetties to data centres.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>Industries</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {INDUSTRIES.map((ind, i) => (
            <article key={ind.id} id={ind.id} className={`split ${i % 2 ? 'split--reverse' : ''}`}>
              <div className="split__img">
                <img src={ind.img} alt={ind.title} loading="lazy" />
                <span className="split__chip">{ind.emoji} {ind.title.split(' ')[0]}</span>
              </div>
              <div className="split__body">
                <span className="eyebrow">Industry · {String(i + 1).padStart(2, '0')}</span>
                <h2 className="split__title">{ind.title}</h2>
                <p>{ind.desc}</p>
                <ul className="split__stats">
                  {ind.stats.map(s => (
                    <li key={s}><span className="dot"></span>{s}</li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn--primary">Discuss Your Project →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

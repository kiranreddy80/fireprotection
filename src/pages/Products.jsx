import { useState } from 'react'
import { Link } from 'react-router-dom'

// Verified Unsplash photos. Each photo's content was opened on Unsplash and confirmed
// to actually match the product. p=true means premium (plus.unsplash.com).
const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=900&h=600&fit=crop&q=80&auto=format`

const PRODUCTS = [
  { id: 'hoses',      cat: 'Equipment',    title: 'Fire Hoses',              desc: 'Heavy-duty rubber-lined and synthetic fire hoses for hydrant lines, hose reels and emergency response. ISI marked, available in 2.5", 1.5" and custom sizes.', img: u('premium_photo-1683133357376-ee581f35158c', true), tag: 'Bestseller' },
  { id: 'pumps',      cat: 'Mechanical',   title: 'Fire Pumps',              desc: 'Diesel & electric fire pumps engineered for unfailing pressure delivery. Centrifugal, positive displacement and end-suction designs available.',           img: u('photo-1560878615-49d7c72df626')                    },
  { id: 'alarms',     cat: 'Electronics',  title: 'Fire Alarm Systems',      desc: 'Panels, detectors, sounders, manual call points and notification modules — UL/FM listed addressable systems for early detection.',                          img: u('photo-1585367437379-e0b71bb18156'),                    tag: 'New' },
  { id: 'valves',     cat: 'Mechanical',   title: 'Industrial Valves',       desc: 'Gate valves, butterfly valves, deluge valves, pressure-reducing and globe valves — built for heavy industrial flow management.',                            img: u('photo-1577678923709-758495cb4497')                    },
  { id: 'sprinklers', cat: 'Suppression',  title: 'Sprinklers System',       desc: 'Pendant, upright, sidewall, ESFR and concealed sprinklers — calibrated for instant suppression in ceilings, racks and walls.',                              img: u('premium_photo-1754251285275-9de8547d082d', true)   },
  { id: 'foam',       cat: 'Suppression',  title: 'Foam Equipments',         desc: 'Foam concentrates, bladder tanks, proportioners, foam chambers and pourers for petrochemical and fuel storage protection.',                                 img: u('photo-1760781620707-a4be2d0070fe'),                    tag: 'Featured' },
  { id: 'monitors',   cat: 'Equipment',    title: 'Monitors',                desc: 'Stationary, portable, manual and remote-operated water/foam monitors for marine jetties, refineries and large warehouses.',                                 img: u('photo-1622783089891-ddf18baab338')                    },
  { id: 'nozzles',    cat: 'Equipment',    title: 'Nozzles',                 desc: 'Branch pipes, jet/spray nozzles, dual-purpose nozzles, automatic variable-flow nozzles for firefighters and hydrant lines.',                                img: u('photo-1576707995936-a6cffe26ef7b')                    },
  { id: 'cabinets',   cat: 'Storage',      title: 'Cabinets',                desc: 'Hose cabinets, breakglass cabinets and hose-reel cabinets in MS, SS and FRP — for indoor and outdoor installations.',                                       img: u('photo-1712640379137-6d2532f887a7')                    },
  { id: 'hydrants',   cat: 'Distribution', title: 'Stand Post Hydrants',     desc: 'Single-headed and double-headed stand post hydrants, oblique and pillar hydrants — confirming to IS 908 standards.',                                        img: u('premium_photo-1776990312840-4aefc08ad1ee', true)   },
  { id: 'couplings',  cat: 'Distribution', title: 'Couplings & Adaptors',    desc: 'Instantaneous couplings, branch pipes, blank caps, adapters and reducers — manufactured to IS, BS and NFPA standards.',                                     img: u('photo-1571118278186-fee459a01c83')                    },
  { id: 'reel',       cat: 'Equipment',    title: 'Hose Reels & Dry Risers', desc: 'Swinging hose reels, fixed reel drums, dry-riser inlets, breeching inlets and outlets — for buildings, hotels and high-rises.',                              img: u('premium_photo-1723856434349-f6698e6ff04f', true)   },
]

const CATEGORIES = ['All', 'Equipment', 'Mechanical', 'Electronics', 'Suppression', 'Storage', 'Distribution']

export default function Products() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === active)

  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>Premium Fire <span className="text-gradient">Equipment</span></h1>
          <p>100 Million+ products sold worldwide. Browse our complete catalogue of certified fire-protection equipment.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>Products</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cat-filters">
            {CATEGORIES.map(c => (
              <button
                key={c}
                className={`cat-filter ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >{c}</button>
            ))}
          </div>

          <div className="prod-grid-2">
            {filtered.map(p => (
              <article key={p.id} id={p.id} className="prod2">
                <div className="prod2__img">
                  <img src={p.img} alt={p.title} loading="lazy" />
                  {p.tag && <span className="prod__tag">{p.tag}</span>}
                  <div className="prod2__overlay">
                    <Link to="/contact" className="btn btn--primary">Enquire Now</Link>
                  </div>
                </div>
                <div className="prod2__body">
                  <span className="prod2__cat">{p.cat}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="prod2__foot">
                    <Link to="/contact" className="cat-card__link">Get Quote →</Link>
                    <span className="prod2__id">SKU: SFS-{p.id.toUpperCase().slice(0, 4)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container cta-strip__inner">
          <div>
            <h2>Looking for bulk orders or custom products?</h2>
            <p>We supply globally — get instant quotes for export, distribution & projects.</p>
          </div>
          <div className="cta-strip__btns">
            <Link to="/contact" className="btn btn--white">Bulk Enquiry</Link>
            <a href="#" className="btn btn--ghost-white">📥 Download Catalogue</a>
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'

// Verified Unsplash photo IDs (same set used in Home solutions showcase).
const u = (id, p = false) =>
  `https://${p ? 'plus' : 'images'}.unsplash.com/${id}?w=900&h=600&fit=crop&q=80&auto=format`

const SOLUTIONS = [
  { id: 'fire-fighting', title: 'Fire Fighting', desc: 'Expertly equipped to tackle all types of fire emergencies with precision and efficiency. Complete suite of firefighting equipment, vehicles and crews ready for action.', features: ['Rapid Response', 'Vehicles', 'Crew Ready'], img: u('premium_photo-1663126664245-94c2feaa8d95', true) },
  { id: 'hydrant', title: 'Hydrant Line Systems', desc: 'Reliable and robust hydrant systems providing rapid response in critical situations. Engineered for high-pressure delivery and unfailing reliability.', features: ['High Pressure', 'Industrial Grade', 'NFPA Compliant'], img: u('photo-1576707995936-a6cffe26ef7b') },
  { id: 'sprinkler', title: 'Sprinkler Line Systems', desc: 'Automatic sprinkler systems designed for immediate action and optimal fire suppression. Pendant, upright, sidewall and ESFR configurations.', features: ['Automatic', 'UL Listed', 'Quick Response'], img: u('photo-1577678923709-758495cb4497') },
  { id: 'monitors', title: 'Monitors & Fire Fighting Machines', desc: 'Advanced firefighting machinery for high-volume control. Remote-operated monitors and mobile firefighting platforms for the most demanding environments.', features: ['Remote Control', 'High Capacity', 'Mobile'], img: u('photo-1634468413956-831adf9d5a06') },
  { id: 'foam', title: 'Foam Systems', desc: 'Specialized foam suppression for flammable liquid fires. Proportioning units, foam concentrates and bladder tanks engineered for petrochemical applications.', features: ['Class B Fires', 'Tank Protection', 'Dual Agent'], img: u('photo-1760781620707-a4be2d0070fe') },
  { id: 'deluge', title: 'Deluge Systems & Pressure Control', desc: 'Industrial deluge valves, pressure control and globe valves for high-volume fire protection across hazardous facilities.', features: ['Pressure Reducing', 'Industrial', 'Stainless Steel'], img: u('premium_photo-1682146608393-30f525641b36', true) },
  { id: 'dcp', title: 'Dry Chemical Powder System', desc: 'Versatile rapid-response systems for suppressing a wide range of fires. Mono-ammonium phosphate and sodium bicarbonate based agents.', features: ['Rapid Response', 'Multi-Class', 'Portable'], img: u('photo-1625958936686-a9343dc35b5b') },
  { id: 'mist', title: 'Water Mist Systems', desc: 'Eco-friendly suppression with high-pressure micro-droplet technology. Uses 90% less water while providing superior cooling and oxygen displacement.', features: ['Eco-Friendly', 'Low Damage', 'High Pressure'], img: u('premium_photo-1675303345982-73d7ce3944a3', true) },
  { id: 'gas', title: 'Gaseous Fire Suppression', desc: 'Clean agent gas-based solutions for sensitive electronic environments — FM-200, Novec 1230, CO₂ and inert gas systems for data centres and control rooms.', features: ['Clean Agent', 'Data Center', 'No Residue'], img: u('photo-1580106815433-a5b1d1d53d85') },
  { id: 'alarm', title: 'Fire Alarm Detection', desc: 'State-of-the-art detection for early warning. Addressable panels, smoke, heat, beam and aspirating detectors with 24/7 monitoring integration.', features: ['Addressable', '24/7 Monitor', 'IoT Ready'], img: u('premium_photo-1661490162121-41df314e1ef1', true) },
  { id: 'oil', title: 'Oil Tanks Fire System', desc: 'Specialized protection for high-hazard hydrocarbon storage areas. Fixed roof, floating roof and bund area protection schemes.', features: ['Tank Farms', 'Refineries', 'Bund Protection'], img: u('premium_photo-1682144333631-eac578433ea1', true) },
  { id: 'special', title: 'Special Application Fire Protection', desc: 'Tailored solutions engineered for unique industry challenges — kitchen suppression, transformer protection, helipads, dust collectors and more.', features: ['Custom Engineered', 'Niche', 'Tailored'], img: u('photo-1575867094974-9e16b6f55360') },
]

export default function Solutions() {
  return (
    <>
      <section className="banner">
        <div className="container banner__inner">
          <h1>Our <span className="text-gradient">Fire Safety</span> Solutions</h1>
          <p>Twelve flagship solutions, certified to global standards, engineered for every environment, every risk profile, every industry.</p>
          <div className="crumbs"><Link to="/">Home</Link><span>/</span><span>Solutions</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cat-grid">
            {SOLUTIONS.map((s, i) => (
              <article key={s.id} id={s.id} className="cat-card">
                <div className="cat-card__img cat-card__img--photo">
                  <img src={s.img} alt={s.title} loading="lazy" />
                  <span className="cat-card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="cat-card__body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="cat-card__features">
                    {s.features.map(f => <span key={f}>{f}</span>)}
                  </div>
                  <Link to="/contact" className="cat-card__link">Request Information →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container cta-strip__inner">
          <div>
            <h2>Need a custom solution for your facility?</h2>
            <p>Our engineering team designs bespoke systems for the most demanding environments.</p>
          </div>
          <div className="cta-strip__btns">
            <Link to="/contact" className="btn btn--white">Talk to an Engineer</Link>
          </div>
        </div>
      </section>
    </>
  )
}

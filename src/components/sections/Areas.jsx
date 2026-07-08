import AREAS from '../../data/areas.js'
import FlowingLines from '../common/FlowingLines.jsx'
import RevealOnScroll from '../common/RevealOnScroll.jsx'
import SectionNumber from '../common/SectionNumber.jsx'
import styles from './Areas.module.css'

export default function Areas() {
  return (
    <section id="areas" className={`section-dark ${styles.areas}`}>
      <FlowingLines />

      <div className={`container ${styles.inner}`}>
        <RevealOnScroll className={styles.heading}>
          <SectionNumber value={4} />
          <h2 className={`section-title ${styles.title}`}>Áreas de práctica</h2>
          <p className={`fr-it gold ${styles.lead}`}>
            Cobertura integral: cada caso lo toma quien mejor lo conoce.
          </p>
        </RevealOnScroll>

        <div className={styles.grid}>
          {AREAS.map((area, i) => (
            <RevealOnScroll key={area.id} delay={Math.min(i * 0.05, 0.3)}>
              <div className={styles.card}>
                <span className={styles.num}>{String(area.number).padStart(2, '0')}</span>
                <h3 className={styles.name}>{area.name}</h3>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

import FlowingLines from '../common/FlowingLines.jsx'
import RevealOnScroll from '../common/RevealOnScroll.jsx'
import logoMark from '../../assets/logo-mark.png'
import styles from './Brand.module.css'

export default function Brand() {
  return (
    <section id="marca" className={`section-dark ${styles.brand}`}>
      <FlowingLines />

      <div className={styles.inner}>
        <RevealOnScroll className={styles.emblem}>
          <span className={styles.glow} />
          <svg className={styles.ring} viewBox="0 0 200 200" aria-hidden="true">
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="1.5"
              strokeDasharray="18 14"
              opacity="0.55"
            />
          </svg>
          <img src={logoMark} alt="Isotipo LOYAL" className={styles.mark} />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <p className={styles.phrase}>
            Detrás de cada caso hay <span className="gold">una persona</span> y una realidad distinta. Por eso
            damos soluciones <span className="gold">a tu medida</span>.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  )
}

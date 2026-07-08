import CASES from '../../data/cases.js'
import RevealOnScroll from '../common/RevealOnScroll.jsx'
import SectionNumber from '../common/SectionNumber.jsx'
import styles from './Cases.module.css'

export default function Cases() {
  return (
    <section id="casos" className={`section-light ${styles.cases}`}>
      <div className="container">
        <RevealOnScroll className={styles.heading}>
          <SectionNumber value={5} />
          <h2 className={`section-title ${styles.title}`}>Casos y resultados</h2>
          <p className={`fr-it gold ${styles.lead}`}>
            Algunos ejemplos de cómo acompañamos a nuestros clientes hasta la solución.
          </p>
        </RevealOnScroll>

        <div className={styles.grid}>
          {CASES.map((item, i) => (
            <RevealOnScroll key={item.id} delay={Math.min(i * 0.1, 0.3)}>
              <div className={styles.card}>
                <span className={styles.tag}>{item.tag}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.desc}>{item.description}</p>
                <p className={styles.result}>{item.result}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <p className={styles.note}>
          * Casos ilustrativos y anonimizados, presentados con fines informativos. No garantizan resultados
          futuros; cada situación se evalúa de forma individual. Textos a confirmar por el estudio.
        </p>
      </div>
    </section>
  )
}

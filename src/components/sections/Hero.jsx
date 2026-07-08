import { motion } from 'framer-motion'
import Button from '../common/Button.jsx'
import FlowingLines from '../common/FlowingLines.jsx'
import styles from './Hero.module.css'

// Entradas escalonadas al cargar (no whileInView: es lo primero que ve el usuario).
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.6, 0.2, 0.2, 1] },
})

export default function Hero() {
  return (
    <section id="inicio" className={`section-dark ${styles.hero}`}>
      <FlowingLines />

      <div className={`container ${styles.inner}`}>
        <motion.p {...fadeUp(0)} className={styles.eyebrow}>
          Equipo · Cercanía · Soluciones a medida
        </motion.p>

        <motion.h1 {...fadeUp(0.1)} className={`${styles.title} section-title`}>
          A tu lado en cada paso
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className={styles.subtitle}>
          un equipo, todas tus soluciones legales
        </motion.p>

        <motion.p {...fadeUp(0.3)} className={styles.desc}>
          Somos un estudio integrado por jóvenes abogados con una mirada actual del derecho.
          Asesoramos y representamos en todas las ramas, con compromiso, responsabilidad y
          confidencialidad en cada caso.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className={styles.actions}>
          <Button href="#contacto">Consultá tu caso</Button>
          <Button href="#equipo" variant="ghost">
            Conocé al equipo
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

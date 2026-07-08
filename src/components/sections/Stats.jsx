import STATS from '../../data/stats.js'
import useCountUp from '../../hooks/useCountUp.js'
import styles from './Stats.module.css'

function StatItem({ value, suffix, label }) {
  const { ref, value: current } = useCountUp(value)

  return (
    <div ref={ref} className={styles.item}>
      <div className={styles.value}>
        {current}
        {suffix}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={`container ${styles.grid}`}>
        {STATS.map((stat) => (
          <StatItem key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
        ))}
      </div>
    </section>
  )
}

import TEAM from '../../data/team.js'
import RevealOnScroll from '../common/RevealOnScroll.jsx'
import SectionNumber from '../common/SectionNumber.jsx'
import MemberCard from './MemberCard.jsx'
import styles from './Team.module.css'

export default function Team() {
  return (
    <section id="equipo" className={`section-light ${styles.team}`}>
      <div className="container">
        <RevealOnScroll className={styles.heading}>
          <SectionNumber value={3} />
          <h2 className={`section-title ${styles.title}`}>Nuestro equipo</h2>
          <p className={`fr-it gold ${styles.lead}`}>
            Seis abogados, una misma vocación: acompañarte de cerca en cada etapa de tu caso.
          </p>
        </RevealOnScroll>

        <div className={styles.grid}>
          {TEAM.map((member, i) => (
            <RevealOnScroll key={member.id} delay={Math.min(i * 0.08, 0.32)}>
              <MemberCard member={member} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

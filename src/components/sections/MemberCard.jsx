import { WhatsappIcon } from '../common/Icons.jsx'
import { toWhatsappLink } from '../../utils/whatsapp.js'
import styles from './MemberCard.module.css'

// Tarjeta reutilizable de un integrante del equipo.
// La foto es un placeholder con iniciales: reemplazar por <img> real (ver README).
export default function MemberCard({ member }) {
  const { name, role, initials, photo, areas, whatsapp } = member
  const firstName = name.split(' ').find((w) => !['Dr.', 'Dra.'].includes(w)) ?? ''
  const waLink = toWhatsappLink(whatsapp, `Hola ${firstName}, te escribo desde la web de LOYAL Estudio Jurídico.`)

  return (
    <div className={styles.card}>
      <span className={styles.topLine} />

      <div className={styles.photo}>
        {photo ? (
          <img src={photo} alt={name} className={styles.photoImg} loading="lazy" />
        ) : (
          <span className={styles.initials}>{initials}</span>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
      </div>

      <div className={styles.overlay}>
        <ul className={styles.areas}>
          {areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <a className={styles.waBtn} href={waLink} target="_blank" rel="noreferrer">
          <WhatsappIcon size={15} /> WhatsApp
        </a>
      </div>
    </div>
  )
}

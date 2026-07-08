import Button from '../common/Button.jsx'
import { WhatsappIcon } from '../common/Icons.jsx'
import RevealOnScroll from '../common/RevealOnScroll.jsx'
import SectionNumber from '../common/SectionNumber.jsx'
import TEAM from '../../data/team.js'
import { toWhatsappLink } from '../../utils/whatsapp.js'
import styles from './Contact.module.css'

// WhatsApp principal de contacto: por defecto el primero del equipo (recepción general).
// Cambiar acá si el estudio define un número institucional propio.
const MAIN_WHATSAPP = TEAM[0].whatsapp
const MAIN_MESSAGE = 'Hola, quiero hacer una consulta con LOYAL Estudio Jurídico.'

export default function Contact() {
  return (
    <section id="contacto" className={`section-light ${styles.contact}`}>
      <div className="container">
        <RevealOnScroll className={styles.card}>
          <SectionNumber value={7} />
          <h2 className={`section-title ${styles.title}`}>Consultá tu caso hoy</h2>
          <p className={`fr-it gold ${styles.address}`}>Entre Ríos 130, Santiago del Estero</p>
          <p className={styles.desc}>
            Cada abogado del equipo te atiende según la necesidad puntual de tu caso. Escribinos y te
            derivamos con quien corresponda.
          </p>

          <div className={styles.actions}>
            <Button href={toWhatsappLink(MAIN_WHATSAPP, MAIN_MESSAGE)} target="_blank" rel="noreferrer">
              <WhatsappIcon size={17} /> Escribinos por WhatsApp
            </Button>
          </div>

          {/*
            Sistema de turnos (a futuro): acá se integraría un widget o formulario de reserva
            (por ejemplo Cal.com, Calendly o un backend propio). Se deja preparado el lugar en
            el layout, comentado, para no bloquear el lanzamiento actual del sitio.

            <TurnosWidget />
          */}
        </RevealOnScroll>
      </div>
    </section>
  )
}

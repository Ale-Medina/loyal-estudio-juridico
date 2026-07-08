import { InstagramIcon } from '../common/Icons.jsx'
import logoFull from '../../assets/logo-full.png'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#inicio" aria-label="LOYAL Estudio Jurídico">
          <img src={logoFull} alt="LOYAL Estudio Jurídico" />
        </a>

        <div className={styles.meta}>
          <a href="https://www.instagram.com/loyal.estudiojuridico" target="_blank" rel="noreferrer">
            <InstagramIcon size={15} /> @loyal.estudiojuridico
          </a>
          <span>Entre Ríos 130, Santiago del Estero</span>
        </div>

        <div className={styles.rule} />
        <div className={styles.copy}>© {year} LOYAL · Estudio Jurídico · Santiago del Estero</div>
      </div>
    </footer>
  )
}

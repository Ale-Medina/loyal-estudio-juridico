import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../common/Button.jsx'
import { MenuIcon } from '../common/Icons.jsx'
import useActiveSection from '../../hooks/useActiveSection.js'
import logoFull from '../../assets/logo-full.png'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'equipo', label: 'Equipo' },
  { id: 'areas', label: 'Áreas' },
  { id: 'casos', label: 'Casos' },
  { id: 'contacto', label: 'Contacto' },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function Header() {
  const { activeId, hidden } = useActiveSection(SECTION_IDS)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const linkRefs = useRef({})

  // Mide la posición del link activo para deslizar el indicador dorado debajo de él.
  useLayoutEffect(() => {
    const activeLink = linkRefs.current[activeId]
    if (activeLink) {
      setIndicator({ left: activeLink.offsetLeft, width: activeLink.offsetWidth })
    }
  }, [activeId])

  // Cierra el menú mobile automáticamente al cambiar de sección.
  useEffect(() => {
    setMobileOpen(false)
  }, [activeId])

  // Bloquea el scroll del body mientras el menú mobile está abierto.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`${styles.topbar} ${hidden ? styles.hide : ''}`}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#inicio" aria-label="LOYAL Estudio Jurídico">
          <img src={logoFull} alt="LOYAL Estudio Jurídico" />
        </a>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              ref={(el) => (linkRefs.current[item.id] = el)}
              href={`#${item.id}`}
              className={`${styles.link} ${activeId === item.id ? styles.linkActive : ''}`}
            >
              {item.label}
            </a>
          ))}
          <span className={styles.indicator} style={{ left: indicator.left, width: indicator.width }} />
          <Button href="#contacto" size="small" className={styles.cta}>
            Consultá
          </Button>
        </nav>

        <button
          className={styles.burger}
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {/* Portaled a document.body: el header usa backdrop-filter, que lo convierte
          en containing block de sus descendientes `fixed` y rompe un overlay
          full-screen si queda anidado adentro. */}
      {createPortal(
        <nav className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
          ))}
          <Button href="#contacto" size="small" className={styles.mobileCta} onClick={() => setMobileOpen(false)}>
            Consultá
          </Button>
        </nav>,
        document.body,
      )}
    </header>
  )
}

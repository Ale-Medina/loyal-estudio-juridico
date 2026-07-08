import { useEffect, useRef, useState } from 'react'

const HIDE_THRESHOLD = 80 // px de scroll antes de empezar a ocultar el header

// Combina dos comportamientos del header fijo:
// 1) detecta qué sección está "activa" según el scroll, para el indicador deslizante del nav.
// 2) detecta la dirección del scroll, para ocultar el header al bajar y mostrarlo al subir.
export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(',')])

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      const goingDown = currentY > lastScrollY.current
      setHidden(goingDown && currentY > HIDE_THRESHOLD)
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { activeId, hidden }
}

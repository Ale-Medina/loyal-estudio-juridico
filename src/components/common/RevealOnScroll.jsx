import { motion } from 'framer-motion'

// Envuelve cualquier bloque para que entre con fade + subida al aparecer en el viewport.
// `delay` permite escalonar elementos de una misma grilla (efecto stagger simple).
export default function RevealOnScroll({
  children,
  delay = 0,
  y = 28,
  duration = 0.7,
  once = true,
  amount = 0.25,
  className,
  as: Component = motion.div,
  ...props
}) {
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.6, 0.2, 0.2, 1] }}
      {...props}
    >
      {children}
    </Component>
  )
}

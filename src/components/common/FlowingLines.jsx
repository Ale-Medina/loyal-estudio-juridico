import styles from './FlowingLines.module.css'

// Fondo decorativo para secciones oscuras: líneas doradas curvas que fluyen
// lentamente (stroke-dashoffset animado en CSS, no JS, para no afectar performance).
// Cuatro capas a distinta velocidad/opacidad dan sensación de profundidad y movimiento sutil.
const LAYERS = [
  { d: 'M -100,180 C 250,40 550,320 900,160 S 1550,60 1900,220', className: styles.l1 },
  { d: 'M -100,420 C 300,300 650,560 1000,380 S 1600,260 1900,460', className: styles.l2 },
  { d: 'M -100,650 C 350,520 600,780 950,600 S 1550,480 1900,680', className: styles.l3 },
  { d: 'M -100,80 C 200,220 500,-40 850,120 S 1500,260 1900,60', className: styles.l4 },
]

export default function FlowingLines({ className = '' }) {
  return (
    <svg
      className={`${styles.lines} ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {LAYERS.map((layer, i) => (
        <path key={i} d={layer.d} className={`${styles.path} ${layer.className}`} />
      ))}
    </svg>
  )
}

import styles from './SectionNumber.module.css'

// Numeración editorial estilo "01", "02"... en Fraunces italic dorado.
export default function SectionNumber({ value, className = '' }) {
  const padded = String(value).padStart(2, '0')
  return <span className={`${styles.number} ${className}`}>{padded}</span>
}

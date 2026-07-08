import styles from './Button.module.css'

// Botón reutilizable: variant "primary" (dorado sólido) o "ghost" (borde dorado).
// Renderiza <a> si recibe href, o <button> en caso contrario.
export default function Button({ variant = 'primary', size, href, children, className = '', ...props }) {
  const classes = [styles.btn, styles[variant], size === 'small' ? styles.small : '', className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

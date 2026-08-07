import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.line}>Divyanshi Sengar — Bengaluru</span>
      <span className={styles.line}>Built with React and CSS. No animation libraries.</span>
    </footer>
  )
}

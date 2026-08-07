import { useActiveSection } from '../../hooks/useActiveSection'
import { ScrollProgress } from '../ui/ScrollProgress'
import styles from './Nav.module.css'

const NAV_ITEMS = [
  { id: 'work', number: '01', label: 'work' },
  { id: 'projects', number: '02', label: 'projects' },
  { id: 'stack', number: '03', label: 'stack' },
  { id: 'resume', number: '04', label: 'résumé' },
  { id: 'about', number: '05', label: 'about' },
  { id: 'awards', number: '06', label: 'awards' },
  { id: 'contact', number: '07', label: 'contact' },
]

export function Nav() {
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id))

  return (
    <nav className={styles.nav} aria-label="Primary">
      <a href="#top" className={styles.wordmark}>
        Divyanshi<span className={styles.dot}>.</span>
      </a>
      <ul className={styles.links}>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`${styles.link} ${activeId === item.id ? styles.linkActive : ''}`}
            >
              <span className={styles.linkNumber}>{item.number}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <ScrollProgress />
    </nav>
  )
}

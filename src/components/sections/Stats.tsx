import { stats } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import styles from './Stats.module.css'

export function Stats() {
  return (
    <div className={styles.stats}>
      <dl className={styles.grid}>
        {stats.map((stat, index) => (
          <Reveal as="div" index={index} className={styles.cell} key={stat.label}>
            <dt className={styles.value}>{stat.value}</dt>
            <dd className={styles.label}>{stat.label}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  )
}

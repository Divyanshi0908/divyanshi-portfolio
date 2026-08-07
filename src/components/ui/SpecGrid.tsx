import type { Spec } from '../../data/types'
import styles from './SpecGrid.module.css'

interface SpecGridProps {
  specs: Spec[]
}

export function SpecGrid({ specs }: SpecGridProps) {
  return (
    <dl className={styles.grid}>
      {specs.map((spec) => (
        <div className={styles.cell} key={spec.label}>
          <dt className={styles.label}>{spec.label}</dt>
          <dd className={styles.detail}>{spec.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

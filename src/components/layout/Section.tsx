import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  number: string
  title: string
  children: ReactNode
}

export function Section({ id, number, title, children }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <span className={styles.number} aria-hidden="true">
          {number}
        </span>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <div className={styles.rule} aria-hidden="true" />
      </div>
      {children}
    </section>
  )
}

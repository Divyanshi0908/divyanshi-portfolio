import { currentRole, workItems } from '../../data/experience'
import { Section } from '../layout/Section'
import { WorkCard } from './WorkCard'
import styles from './Work.module.css'

export function Work() {
  return (
    <Section id="work" number="01" title="Work">
      <div className={styles.headerRow}>
        <span className={styles.roleTitle}>{currentRole.title}</span>
        <span className={styles.period}>{currentRole.period}</span>
      </div>
      <div className={styles.cards}>
        {workItems.map((item, index) => (
          <WorkCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </Section>
  )
}

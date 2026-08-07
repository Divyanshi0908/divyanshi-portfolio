import { stackGroups } from '../../data/stack'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import { Tag } from '../ui/Tag'
import styles from './Stack.module.css'

export function Stack() {
  return (
    <Section id="stack" number="03" title="Stack">
      <div className={styles.groups}>
        {stackGroups.map((group, index) => (
          <Reveal
            as="div"
            index={index}
            className={`${styles.group} ${group.featured ? styles.featured : ''}`}
            key={group.label}
          >
            <span className={styles.label}>{group.label}</span>
            <div className={styles.items}>
              {group.items.map((item) => (
                <Tag key={item} name={item} highlight={group.featured} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

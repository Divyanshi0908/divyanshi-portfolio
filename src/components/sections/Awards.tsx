import { awards } from '../../data/awards'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import styles from './Awards.module.css'

export function Awards() {
  return (
    <Section id="awards" number="06" title="Awards">
      <div className={styles.rows}>
        {awards.map((award, index) => (
          <Reveal as="div" index={index} className={styles.row} key={award.title}>
            <span className={styles.year}>{award.year}</span>
            <div>
              <p className={styles.title}>{award.title}</p>
              <p className={styles.description}>{award.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

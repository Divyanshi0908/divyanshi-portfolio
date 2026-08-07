import { education } from '../../data/education'
import { Reveal } from '../ui/Reveal'
import styles from './About.module.css'

export function Education() {
  return (
    <ol className={styles.timeline}>
      {education.map((item, index) => (
        <Reveal as="li" index={index} className={styles.item} key={item.period}>
          <span className={styles.node} aria-hidden="true" />
          <span className={styles.period}>{item.period}</span>
          <p className={styles.degree}>{item.degree}</p>
          <span className={styles.institution}>{item.institution}</span>
          <span className={styles.detail}>{item.detail}</span>
        </Reveal>
      ))}
    </ol>
  )
}

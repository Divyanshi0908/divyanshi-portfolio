import { profile } from '../../data/profile'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import { Education } from './Education'
import styles from './About.module.css'

export function About() {
  const [opener, ...rest] = profile.aboutParagraphs

  return (
    <Section id="about" number="05" title="About">
      <div className={styles.grid}>
        <Reveal as="div">
          <p className={styles.pullQuote}>{opener}</p>
          {rest.map((paragraph) => (
            <p className={styles.paragraph} key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Education />
      </div>
    </Section>
  )
}

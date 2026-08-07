import { Fragment } from 'react'
import { profile } from '../../data/profile'
import { Button } from '../ui/Button'
import styles from './Hero.module.css'

const EMPHASIZED_PHRASES = ['production systems', 'AI-assisted internal tooling']

function renderLede(text: string) {
  const pattern = new RegExp(`(${EMPHASIZED_PHRASES.join('|')})`, 'g')
  const parts = text.split(pattern)

  return parts.map((part, index) =>
    EMPHASIZED_PHRASES.includes(part) ? (
      <strong key={index}>{part}</strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  )
}

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <p className={`${styles.eyebrow} ${styles.loadItem}`}>
        <span className={styles.eyebrowRule} aria-hidden="true" />
        {profile.heroEyebrow}
      </p>
      <h1 className={`${styles.name} ${styles.loadItem}`}>
        {profile.firstName}
        <br />
        <span className={styles.surname}>{profile.lastName}</span>
      </h1>
      <div className={`${styles.rule} ${styles.loadItem}`} aria-hidden="true" />
      <p className={`${styles.lede} ${styles.loadItem}`}>{renderLede(profile.heroLede)}</p>
      <div className={`${styles.actions} ${styles.loadItem}`}>
        <Button href="#work" variant="solid">
          See the work
        </Button>
        <Button href="#resume" variant="outline">
          Résumé
        </Button>
      </div>
    </section>
  )
}

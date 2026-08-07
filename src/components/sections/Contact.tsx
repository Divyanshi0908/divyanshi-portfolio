import { profile } from '../../data/profile'
import { CopyButton } from '../ui/CopyButton'
import { Reveal } from '../ui/Reveal'
import styles from './Contact.module.css'

export function Contact() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <h2 id="contact-heading" className={styles.eyebrow}>
        07 · Contact
      </h2>
      <Reveal as="div" className={styles.emailRow}>
        <a href={mailto} className={styles.email}>
          {profile.email}
        </a>
        <CopyButton value={profile.email} />
      </Reveal>
      <div className={styles.linkRow}>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className={styles.link}>
          GitHub
        </a>
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className={styles.link}>
          {profile.phone}
        </a>
        <a href="/resume.pdf" className={styles.link}>
          Résumé
        </a>
      </div>
    </section>
  )
}

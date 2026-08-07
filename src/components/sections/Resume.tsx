import { profile } from '../../data/profile'
import { Section } from '../layout/Section'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import styles from './Resume.module.css'

export function Resume() {
  return (
    <Section id="resume" number="04" title="Résumé">
      <div className={styles.grid}>
        <div>
          <p className={styles.intro}>
            The same story in one page, if you&rsquo;d rather scan it.
          </p>
          <div className={styles.actions}>
            <Button href="/resume.pdf" download variant="solid">
              Download PDF
            </Button>
            <Button href="/resume.pdf" target="_blank" rel="noreferrer" variant="outline">
              Open in new tab
            </Button>
          </div>
          <span className={styles.meta}>PDF · updated {profile.resumeUpdated}</span>
        </div>

        <Reveal as="div" index={1}>
          <div className={`${styles.previewFrame} ${styles.desktopPreview}`}>
            <object
              className={styles.object}
              data="/resume.pdf#toolbar=0&navpanes=0&view=FitH"
              type="application/pdf"
              aria-label="Résumé preview"
            >
              <img
                src="/resume-preview.png"
                alt="First page of Divyanshi Sengar's résumé"
                className={styles.previewImage}
              />
            </object>
          </div>
          <div className={`${styles.previewFrame} ${styles.mobilePreview}`}>
            <img
              src="/resume-preview.png"
              alt="First page of Divyanshi Sengar's résumé"
              className={styles.previewImage}
            />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import { Tag } from '../ui/Tag'
import styles from './Projects.module.css'

function isPlaceholder(href: string) {
  return href.startsWith('TODO_')
}

export function Projects() {
  return (
    <Section id="projects" number="02" title="Projects">
      <div className={styles.grid}>
        {projects.map((project, index) => {
          const liveLinks = project.links.filter((link) => !isPlaceholder(link.href))

          return (
            <Reveal as="article" index={index} className={styles.card} key={project.id}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <Tag key={tag.name} name={tag.name} highlight={tag.highlight} />
                ))}
              </div>
              {liveLinks.length > 0 && (
                <div className={styles.linkRow}>
                  {liveLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.link}
                    >
                      {link.label}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

import type { WorkItem } from '../../data/types'
import { Reveal } from '../ui/Reveal'
import { SpecGrid } from '../ui/SpecGrid'
import { Tag } from '../ui/Tag'
import styles from './Work.module.css'

interface WorkCardProps {
  item: WorkItem
  index: number
}

export function WorkCard({ item, index }: WorkCardProps) {
  return (
    <Reveal as="article" index={index} className={styles.card}>
      <h3 className={styles.cardTitle}>{item.title}</h3>
      <p className={styles.problem}>{item.problem}</p>
      <SpecGrid specs={item.specs} />
      <div className={styles.tags}>
        {item.tags.map((tag) => (
          <Tag key={tag.name} name={tag.name} highlight={tag.highlight} />
        ))}
      </div>
    </Reveal>
  )
}

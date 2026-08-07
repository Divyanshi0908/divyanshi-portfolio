import styles from './Tag.module.css'

interface TagProps {
  name: string
  highlight?: boolean
}

export function Tag({ name, highlight }: TagProps) {
  return (
    <span className={`${styles.tag} ${highlight ? styles.highlight : ''}`}>{name}</span>
  )
}

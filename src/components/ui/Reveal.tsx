import type { ElementType, ReactNode } from 'react'
import styles from './Reveal.module.css'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  index?: number
  className?: string
}

export function Reveal({ children, as: Tag = 'div', index = 0, className = '' }: RevealProps) {
  return (
    <Tag
      className={`${styles.reveal} ${className}`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {children}
    </Tag>
  )
}

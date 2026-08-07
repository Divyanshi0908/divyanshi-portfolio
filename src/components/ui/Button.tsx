import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

interface CommonProps {
  variant?: 'solid' | 'outline'
  children: ReactNode
}

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; as?: never }

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type Props = ButtonAsAnchor | ButtonAsButton

export function Button({ variant = 'solid', children, ...props }: Props) {
  const className = `${styles.button} ${variant === 'solid' ? styles.solid : styles.outline}`

  if ('href' in props && props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsAnchor
    return (
      <a className={className} href={href} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} {...(props as ButtonAsButton)}>
      {children}
    </button>
  )
}

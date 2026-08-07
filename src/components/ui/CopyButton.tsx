import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import styles from './CopyButton.module.css'

interface CopyButtonProps {
  value: string
}

export function CopyButton({ value }: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => copy(value)}
      aria-label="Copy email address to clipboard"
    >
      <span className={styles.label} aria-live="polite">
        {copied ? 'copied' : 'copy'}
      </span>
    </button>
  )
}

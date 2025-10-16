import styles from './MobileShell.module.css'

export default function MobileShell({ children }) {
  return (
    <div className={styles.pageWrap}>
      <div className={styles.phoneFrame}>
        {children}
      </div>
    </div>
  )
}

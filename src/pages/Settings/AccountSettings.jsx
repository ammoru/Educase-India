import styles from './AccountSettings.module.css'
import { useUser } from '../../UserContext.jsx'

export default function AccountSettings(){
  const { user } = useUser()
  return (
    <div className={styles.wrap}>
      <header className={styles.header}>Account Settings</header>
      <section className={styles.card}>
        <div className={styles.row}>
          <img className={styles.avatar} src="https://i.pravatar.cc/80" alt="avatar" />
          <div className={styles.meta}>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>
        <p className={styles.bio}>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam</p>
      </section>
    </div>
  )
}

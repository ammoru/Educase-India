import { Link } from 'react-router-dom'
import styles from './Welcome.module.css'

export default function Welcome(){
  return (
    <div className={styles.wrap}>
      <div className={styles.content}>
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/signup">Create Account</Link>
          <Link className={styles.secondary} to="/login">Already Registered? Login</Link>
        </div>
      </div>
    </div>
  )
}

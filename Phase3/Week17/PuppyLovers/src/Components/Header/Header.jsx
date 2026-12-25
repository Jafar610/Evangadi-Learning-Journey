import styles from "./Header.module.css"
function Header() {
  return (
    <header className={`${styles.header} ${styles.bgBlue}`}>
      <h1>Puppy Lovers Page</h1>
    </header>
  )
}

export default Header


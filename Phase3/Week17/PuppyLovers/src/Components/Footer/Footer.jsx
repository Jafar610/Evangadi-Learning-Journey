import styles from "./Footer.module.css"
function Footer() {
  return (
    <footer className={`${styles['bg-Blue']} ${styles.footer}`}>
        <h2>Developed By: Group</h2>
    </footer>
  )
}

export default Footer
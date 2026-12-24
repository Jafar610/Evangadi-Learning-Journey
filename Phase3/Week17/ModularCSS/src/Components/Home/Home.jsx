import styles from  "./home.module.css"
function Home() {
  return (
    <div>
        <h1 className={styles.bg}>Welcome to home page.</h1>
        <a href="/about">Go to about page</a>
    </div>
  )
}

export default Home


// styles = {
//     bg: "_bg_1a2b_",
//     btn: "_btn_1"
// }
// // dot
// styles.bg
// styles.btn
// // []
// styles['bg']

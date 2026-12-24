import styles from "./header.module.css";
function Header() {
  return (
    <header className={`${styles.headerWrapper}`}>
      <div className={styles.internalWrapper}>
        <div className={styles.headerLinksWrapper}>
          <ul>
            <li className={styles.logoLink}>
              <a href="/">
                <img src="" />
              </a>
            </li>
            <li>
              <a href="./about.html">About</a>
            </li>
            <li>
              <a href="iphone.html">iphone</a>
            </li>
            <li>
              <a href="#">ipad</a>
            </li>
            <li>
              <a href="#">watch</a>
            </li>
            <li>
              <a href="#">tv</a>
            </li>
            <li>
              <a href="#">Music</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
            <li className={styles.searchLink}>
              <a href="/search/">
                <img src="" />
              </a>
            </li>
            <li className={styles.cartLink}>
              <a href="/cart/">
                <img src="" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;

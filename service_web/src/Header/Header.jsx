import styles from './Header.module.css';
function Header() {
  

  return (
    <header className={styles.head}>
      <h1>SF APP</h1>
      <u className={styles.nav} >
        <li className={styles.links}><a href="">Home</a></li>
        <li className={styles.links}><a href="">Service</a></li>
        <li className={styles.links}><a href="">About</a></li>
      </u>
    </header>
  );
}
export default Header;
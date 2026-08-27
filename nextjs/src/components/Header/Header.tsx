import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo}>DBS</a>
      <a href="/info" className={styles.info}>Info</a>
    </header>
  );
}

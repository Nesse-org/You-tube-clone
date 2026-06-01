"use client";
import { useContext } from 'react';
import { ThemeContext } from '../app/layout'; // To'g'ri yo'lga ishonch hosil qiling
import styles from './Header.module.css';

export default function Header() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <span className={styles.menuIcon}>☰</span>
        <div className={styles.logoWrapper}>
          <span className={styles.playIcon}>▶</span>
          <span className={styles.logoText}>YouTube</span>
          <span className={styles.countryCode}>UZ</span>
        </div>
      </div>

      <div className={styles.centerSection}>
        <input type="text" placeholder="Поиск" className={styles.searchInput} />
        <button className={styles.searchButton}>🔍</button>
      </div>

      <div className={styles.rightSection}>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className={styles.themeToggle}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className={styles.signInButton}>👤 Sign In</button>
      </div>
    </header>
  );
}
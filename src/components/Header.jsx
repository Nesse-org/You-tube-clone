"use client";
import { useContext } from 'react';
import { ThemeContext } from '@/app/layout';
import styles from './Header.module.css';

export default function Header() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <header className={styles.header}>
      {/* Chap qism: Logo */}
      <div className={styles.leftSection}>
        <span className={styles.menuIcon}>☰</span>
        <div className={styles.logoWrapper}>
          <span className={styles.playIcon}>▶</span>
          <span className={styles.logoText}>YouTube</span>
          <span className={styles.countryCode}>UZ</span>
        </div>
      </div>

      {/* O'rta qism: Qidiruv paneli */}
      <div className={styles.centerSection}>
        <input 
          type="text" 
          placeholder="Поиск" 
          className={styles.searchInput}
        />
        <button className={styles.searchButton}>🔍</button>
      </div>

      {/* O'ng qism: Amallar */}
      <div className={styles.rightSection}>
        {/* Dark / Light Mode O'zgartirgich tugmasi */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className={styles.themeToggle}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Sign In */}
        <button className={styles.signInButton}>👤 Sign In</button>
      </div>
    </header>
  );
}
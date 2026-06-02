"use client";
import { useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ThemeContext } from '../app/layout';
import styles from './Header.module.css';

export default function Header() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const [query, setQuery] = useState('');
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => setUser(d.user));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) router.push('/search?q=' + encodeURIComponent(query.trim()));
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSearch(e);
  };

  const handleLogout = async () => {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    setUser(null);
    router.refresh();
  };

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
        <input
          type="text"
          placeholder="Поиск"
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKey}
        />
        <button className={styles.searchButton} onClick={handleSearch}>🔍</button>
      </div>
      <div className={styles.rightSection}>
        <button onClick={() => setDarkMode(!darkMode)} className={styles.themeToggle}>
          {darkMode ? '☀️' : '🌙'}
        </button>
        {user ? (
          <div className={styles.userInfo}>
            
            <span className={styles.userName}>{user.name}</span>
            <button className={styles.logoutBtn} onClick={handleLogout}>Выйти</button>
          </div>
        ) : (
          <button className={styles.signInButton} onClick={() => router.push('/login')}>👤 Sign In</button>
        )}
      </div>
    </header>
  );
}


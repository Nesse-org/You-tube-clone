"use client";
import { useState, createContext } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import OfflineNotifier from '../components/OfflineNotifier';
import styles from './layout.module.css';
import './global.css';

export const ThemeContext = createContext();

export default function RootLayout({ children }) {
  const [darkMode, setDarkMode] = useState(true);
  const themeClass = darkMode ? 'dark-theme' : 'light-theme';

  return (
    <html lang="en" className={themeClass}>
      <body className={`${styles.body} ${themeClass}`}>
        <OfflineNotifier />
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
          <Header />
          <div className={styles.wrapper}>
            <aside className={styles.sidebarContainer}>
              <Sidebar />
            </aside>
            <main className={styles.main}>
              {children}
            </main>
          </div>
        </ThemeContext.Provider>
      </body>
    </html>
  );
}


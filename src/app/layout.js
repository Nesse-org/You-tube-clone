"use client";
import { useState, createContext, useEffect } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import OfflineNotifier from '@/components/OfflineNotifier'; // Agar alohida fayl bo'lsa
import styles from './layout.module.css';

export const ThemeContext = createContext();

export default function RootLayout({ children }) {
  const [darkMode, setDarkMode] = useState(true);

  // Tanlangan mavzuni aniq matn sifatida saqlaymiz
  const themeClass = darkMode ? 'dark-theme' : 'light-theme';

  return (
    <html lang="en" className={themeClass}>
      <body className={`${styles.body} ${themeClass}`}>
        <OfflineNotifier />
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
          <Header />
          <div className={styles.wrapper}>
            <Sidebar />
            <main className={styles.main}>
              {children}
            </main>
          </div>
        </ThemeContext.Provider>
      </body>
    </html>
  );
}
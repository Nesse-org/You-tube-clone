import styles from './layout.module.css';

export default function RootLayout({ children }) {
  // ... qolgan kodlar
  return (
    <html lang="en" className={themeClass}>
      <body className={`${styles.body} ${themeClass}`}>
        <OfflineNotifier />
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
          <Header />
          <div className={styles.layoutContainer}>
            <div className={styles.sidebarWrapper}>
              <Sidebar />
            </div>
            <main className={styles.mainContent}>
              {children}
            </main>
          </div>
        </ThemeContext.Provider>
      </body>
    </html>
  );
}
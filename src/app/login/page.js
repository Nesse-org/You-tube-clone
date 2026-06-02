"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function Login() {
  const router = useRouter();
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (tab === 'register' && name.trim().length < 2) {
      setError('Введите имя (минимум 2 символа)');
      setLoading(false);
      return;
    }
    if (!email.includes('@')) {
      setError('Введите корректный email');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('Пароль минимум 6 символов');
      setLoading(false);
      return;
    }
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: tab, email, password, name }),
    });
    setLoading(false);
    window.location.href = '/';
  };

  return (
    <div className={styles.viewport}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}>▶</span>
          <h1 className={styles.title}>YouTube</h1>
          <p className={styles.sub}>UZ</p>
        </div>
        <div className={styles.tabs}>
          <button className={tab === 'login' ? styles.tabActive : styles.tab} onClick={() => { setTab('login'); setError(''); }}>Войти</button>
          <button className={tab === 'register' ? styles.tabActive : styles.tab} onClick={() => { setTab('register'); setError(''); }}>Регистрация</button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          {tab === 'register' && (
            <div className={styles.inputGroup}>
              <label className={styles.label}>Имя</label>
              <input type="text" placeholder="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} className={styles.field} required />
            </div>
          )}
          <div className={styles.inputGroup}>
            <label className={styles.label}>Email</label>
            <input type="email" placeholder="example@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} className={styles.field} required />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Пароль</label>
            <input type="password" placeholder="Минимум 6 символов" value={password} onChange={(e) => setPassword(e.target.value)} className={styles.field} required />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Загрузка...' : tab === 'login' ? 'Войти' : 'Создать аккаунт'}
          </button>
        </form>
        {tab === 'login' && (
          <p className={styles.hint}>Нет аккаунта? <span className={styles.link} onClick={() => setTab('register')}>Зарегистрироваться</span></p>
        )}
        {tab === 'register' && (
          <p className={styles.hint}>Уже есть аккаунт? <span className={styles.link} onClick={() => setTab('login')}>Войти</span></p>
        )}
      </div>
    </div>
  );
}



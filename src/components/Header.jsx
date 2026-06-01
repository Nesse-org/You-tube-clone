"use client";
import { useContext } from 'react';
import { ThemeContext } from '@/app/layout';

export default function Header() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 24px',
      backgroundColor: darkMode ? '#0f0f0f' : '#ffffff',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      {/* Chap tomon: Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
        <span style={{ fontSize: '20px' }}>☰</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ color: '#ff0000', fontSize: '24px' }}>▶</span>
          <span style={{ fontWeight: 'bold', fontSize: '20px', letterSpacing: '-1px' }}>YouTube</span>
          <span style={{ fontSize: '10px', color: '#aaa', alignSelf: 'flex-start' }}>UZ</span>
        </div>
      </div>

      {/* O'rta: Qidiruv paneli */}
      <div style={{ display: 'flex', flex: '0 1 600px', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="Поиск" 
          style={{
            width: '100%',
            padding: '8px 16px',
            backgroundColor: darkMode ? '#121212' : '#f8f8f8',
            color: darkMode ? '#ffffff' : '#000000',
            border: darkMode ? '1px solid #303030' : '1px solid #ccc',
            borderRadius: '40px 0 0 40px',
            fontSize: '16px',
            outline: 'none'
          }}
        />
        <button style={{
          padding: '8px 24px',
          backgroundColor: darkMode ? '#222222' : '#f0f0f0',
          border: darkMode ? '1px solid #303030' : '1px solid #ccc',
          borderLeft: 'none',
          borderRadius: '0 40px 40px 0',
          cursor: 'pointer',
          color: darkMode ? '#ffffff' : '#000000'
        }}>
          🔍
        </button>
      </div>

      {/* O'ng tomon: Tugmalar bo'limi */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        
        {/* TUGMA SHU YERGA QO'SHILDI */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            backgroundColor: darkMode ? '#222' : '#f0f0f0',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Sign In Tugmasi */}
        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          backgroundColor: 'transparent',
          border: '1px solid #3ea6ff',
          color: '#3ea6ff',
          borderRadius: '20px',
          cursor: 'pointer',
          fontWeight: '500',
          fontSize: '14px'
        }}>
          👤 Sign In
        </button>
      </div>
    </header>
  );
}
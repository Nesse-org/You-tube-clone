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
      padding: '10px 20px',
      borderBottom: '1px solid #333'
    }}>
      <div>
        <h2>YouTube Clone</h2>
      </div>

      {/* MANA SHU TUGMA MAVZUNI O'ZGARTIRADI */}
      <button 
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          borderRadius: '20px',
          border: '1px solid #ccc',
          backgroundColor: darkMode ? '#ffffff' : '#000000',
          color: darkMode ? '#000000' : '#ffffff',
          fontWeight: 'bold',
          transition: 'all 0.2s ease'
        }}
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </header>
  );
}
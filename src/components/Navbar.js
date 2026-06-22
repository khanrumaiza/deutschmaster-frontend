import React, { useState } from 'react';
import '../App.css';

function Navbar({ setPage, currentPage, user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="dm-navbar" style={{ padding: '0 24px' }}>
      {/* Logo */}
      <div className="dm-logo">
        <div className="dm-logo-icon">D</div>
        <span className="dm-logo-text">Deutsch<span>Master</span></span>
      </div>

      {/* Main Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>

        <button className={`dm-nav-btn ${currentPage === 'list' ? 'active' : ''}`} onClick={() => setPage('list')}>
          📚 Vocab
        </button>
        <button className={`dm-nav-btn ${currentPage === 'add' ? 'active' : ''}`} onClick={() => setPage('add')}>
          ➕ Add
        </button>
        <button className={`dm-nav-btn ${currentPage === 'search' ? 'active' : ''}`} onClick={() => setPage('search')}>
          🔍 Search
        </button>
        <button className={`dm-nav-btn ${currentPage === 'progress' ? 'active' : ''}`} onClick={() => setPage('progress')}>
          📊 Progress
        </button>

        {/* More Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            className="dm-nav-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: menuOpen ? '#2d2d2d' : 'transparent' }}>
            🎯 Practice ▾
          </button>

          {menuOpen && (
            <div style={{
              position: 'absolute', top: '44px', right: 0,
              background: '#1a1a1a', borderRadius: '12px',
              padding: '8px', minWidth: '180px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              border: '1px solid #2d2d2d', zIndex: 999
            }}>
              {[
                { key: 'quiz', label: '🎯 Article Quiz' },
                { key: 'flashcard', label: '🎴 Flashcards' },
                { key: 'verb', label: '🔤 Verb Trainer' },
                { key: 'sentence', label: '✍️ Sentences' },
                { key: 'imagequiz', label: '🖼️ Image Quiz' },
              ].map(item => (
                <button
                  key={item.key}
                  onClick={() => { setPage(item.key); setMenuOpen(false); }}
                  style={{
                    display: 'block', width: '100%', padding: '10px 14px',
                    background: currentPage === item.key ? '#cc0000' : 'transparent',
                    color: 'white', border: 'none', borderRadius: '8px',
                    textAlign: 'left', cursor: 'pointer', fontSize: '14px',
                    fontWeight: 500, fontFamily: 'Inter, sans-serif',
                    marginBottom: '2px'
                  }}>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User + Logout */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          marginLeft: '8px', paddingLeft: '8px',
          borderLeft: '1px solid #2d2d2d'
        }}>
          <span style={{
            color: '#FFCE00', fontSize: '13px',
            fontWeight: 600, whiteSpace: 'nowrap'
          }}>
            👤 {user}
          </span>
          <button
            onClick={onLogout}
            style={{
              padding: '7px 12px', borderRadius: '8px', border: 'none',
              background: '#dc2626', color: 'white', fontWeight: 600,
              cursor: 'pointer', fontSize: '12px', whiteSpace: 'nowrap'
            }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
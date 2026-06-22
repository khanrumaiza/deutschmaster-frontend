import React, { useState } from 'react'
import axios from 'axios';

function Login({ onLogin, switchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError('Please fill all fields!');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', {
        username, password
      });
      if (res.data.error) {
        setError(res.data.error);
      } else {
        localStorage.setItem('username', res.data.username);
        localStorage.setItem('userId', res.data.userId);
        onLogin(res.data.username);
      }
    } catch (err) {
      setError('Login failed!');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#1a1a1a',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: 'white', borderRadius: '20px',
        padding: '40px', width: '100%', maxWidth: '420px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '56px', height: '56px', background: '#FFCE00',
            borderRadius: '14px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 12px',
            fontSize: '28px', fontWeight: 800, color: '#1a1a1a'
          }}>D</div>
          <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>
            Welcome back!
          </h2>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Login to DeutschMaster
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fee2e2', color: '#dc2626', padding: '12px',
            borderRadius: '10px', marginBottom: '16px', fontSize: '14px', fontWeight: 500
          }}>
            ❌ {error}
          </div>
        )}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
            Username
          </label>
          <input
            className="dm-input"
            placeholder="Enter username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
            Password
          </label>
          <input
            className="dm-input"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <button
          className="dm-btn dm-btn-primary"
          style={{ width: '100%', padding: '14px' }}
          onClick={handleLogin}
          disabled={loading}>
          {loading ? 'Logging in...' : 'Login →'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#6b7280' }}>
          Don't have an account?{' '}
          <span
            onClick={switchToRegister}
            style={{ color: '#cc0000', fontWeight: 600, cursor: 'pointer' }}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;

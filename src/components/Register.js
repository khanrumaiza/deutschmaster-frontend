import React, { useState } from 'react'
import axios from 'axios';

function Register({ onRegister, switchToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username || !email || !password) {
      setError('Please fill all fields!');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters!');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', {
        username, email, password
      });
      if (res.data.error) {
        setError(res.data.error);
      } else {
        setSuccess('Registration successful! Please login.');
        setTimeout(() => switchToLogin(), 2000);
      }
    } catch (err) {
      setError('Registration failed!');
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
            Create Account
          </h2>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Join DeutschMaster today!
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

        {success && (
          <div style={{
            background: '#dcfce7', color: '#16a34a', padding: '12px',
            borderRadius: '10px', marginBottom: '16px', fontSize: '14px', fontWeight: 500
          }}>
            ✅ {success}
          </div>
        )}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
            Username
          </label>
          <input
            className="dm-input"
            placeholder="Choose a username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
            Email
          </label>
          <input
            className="dm-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
            Password
          </label>
          <input
            className="dm-input"
            type="password"
            placeholder="Min 6 characters"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <button
          className="dm-btn dm-btn-primary"
          style={{ width: '100%', padding: '14px' }}
          onClick={handleRegister}
          disabled={loading}>
          {loading ? 'Registering...' : 'Create Account →'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#6b7280' }}>
          Already have an account?{' '}
          <span
            onClick={switchToLogin}
            style={{ color: '#cc0000', fontWeight: 600, cursor: 'pointer' }}>
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;

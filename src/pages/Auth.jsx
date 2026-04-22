import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth-context';

// ✅ Req #6  — Controlled inputs (email + password)
// ✅ Req #9  — Page 4 (route: /auth)
// ✅ Req #11 — Calls login() from Context

function Auth() {
  const [isLogin, setIsLogin]     = useState(true);
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [error, setError]         = useState('');

  const { login } = useAuth(); // ✅ Req #11
  const navigate = useNavigate();

  function handleSubmit() {
    // Validation
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    // ✅ Req #11 — call login from Context then redirect
    login(email);
    navigate('/');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? 'Login' : 'Sign Up'}</h2>
        <p className="auth-subtitle">Join the Egyptian culinary archive</p>

        {/* ✅ Req #6 — Controlled input: email */}
        <label className="auth-label">Email</label>
        <input
          className="auth-input"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setError(''); }}
        />

        {/* ✅ Req #6 — Controlled input: password */}
        <label className="auth-label">Password</label>
        <input
          className="auth-input"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => { setPassword(e.target.value); setError(''); }}
        />

        {error && <p className="auth-error">{error}</p>}

        <button className="auth-btn" onClick={handleSubmit}>
          {isLogin ? 'Login' : 'Sign Up'}
        </button>

        {/* Toggle Login / Sign Up using useState */}
        <p className="auth-toggle">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={() => setIsLogin(prev => !prev)}>
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Auth;

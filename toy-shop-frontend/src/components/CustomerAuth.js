import React, { useState } from 'react';
import { toyApi } from '../services/api';

export default function CustomerAuth({ onAuthSuccess }) {
  const [authMode, setAuthMode] = useState('login');
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPass, setCustPass] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const request =
      authMode === 'register'
        ? toyApi.registerCustomer({ name: custName, email: custEmail, password: custPass })
        : toyApi.loginCustomer({ email: custEmail, password: custPass });

    request
      .then((res) => {
        onAuthSuccess(res.data.customer);
        setCustName('');
        setCustEmail('');
        setCustPass('');
      })
      .catch((err) => alert(err.response?.data?.error || 'Authentication failed!'));
  };

  return (
    <div className="panel-box" style={{ maxWidth: '420px' }}>
      <div className="section-title">— {authMode === 'login' ? 'Customer Login' : 'Register Account'} —</div>
      <form onSubmit={handleSubmit}>
        {authMode === 'register' && (
          <div>
            <input
              type="text"
              placeholder="Your Name (e.g., Customer A)"
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              required
            />
            <br />
          </div>
        )}
        <input
          type="text"
          placeholder="Email ID"
          value={custEmail}
          onChange={(e) => setCustEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={custPass}
          onChange={(e) => setCustPass(e.target.value)}
          required
          style={{ width: '100%', maxWidth: '320px', padding: '10px', marginBottom: '15px', border: '1px solid #d1d5db' }}
        />
        <br />
        <button type="submit" className="hero-btn" style={{ background: '#d19c97', color: '#fff' }}>
          {authMode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
      <div style={{ marginTop: '12px', fontSize: '14px' }}>
        {authMode === 'login' ? (
          <span onClick={() => setAuthMode('register')} style={{ cursor: 'pointer', color: '#d19c97' }}>
            New user? Register here
          </span>
        ) : (
          <span onClick={() => setAuthMode('login')} style={{ cursor: 'pointer', color: '#d19c97' }}>
            Already registered? Login
          </span>
        )}
      </div>
    </div>
  );
}

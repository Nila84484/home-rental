import { useState } from 'react';
import { apiFetch, setLoggedIn } from '../api.js';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');
    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }
    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      if (data.success) {
        setLoggedIn(data.token, data.user);
        window.location.hash = '#/admin';
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Admin Login</h2>
        {error && <div className="error-msg">{error}</div>}
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="admin"
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••"
          onKeyUp={(e) => e.key === 'Enter' && handleLogin()}
        />
        <button className="btn btn-primary btn-block" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;

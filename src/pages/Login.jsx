import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  const { isLoggedIn, login, loginDemo } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // If already logged in, send student straight to Dashboard
  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login({ email, password });
    if (result.ok) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  const handleDemoLogin = () => {
    loginDemo();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <Link to="/" className="login-logo" style={{ display: 'block', textDecoration: 'none' }}>
          🚀 <span>Placely</span>
        </Link>

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Login to unlock your Dashboard & company prep plan.</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-submit">
            Login to Dashboard →
          </button>
        </form>

        <button
          type="button"
          className="demo-login-btn"
          onClick={handleDemoLogin}
        >
          ⚡ Quick Demo Student Login
        </button>

        <p className="signup-text">
          Don&apos;t have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>

        <div className="login-bottom">
          ✨ Your dream career is just one login away.
        </div>
      </div>
    </div>
  );
}

export default Login;

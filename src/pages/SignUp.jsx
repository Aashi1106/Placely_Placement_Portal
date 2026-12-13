import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COMPANIES } from '../data/companiesData';
import './SignUp.css';

function Signup() {
  const { isLoggedIn, signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [targetCompany, setTargetCompany] = useState('tcs');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  // If already logged in, send student straight to Dashboard
  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = signup({
      name,
      email,
      college,
      password,
      targetCompany
    });

    if (result.ok) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <Link to="/" className="signup-logo" style={{ display: 'block', textDecoration: 'none' }}>
          🚀 <span>Placely</span>
        </Link>

        <div className="signup-heading">
          <h1>Join the Universe!</h1>
          <p>Create your account, pick your dream company, and open your Dashboard.</p>
        </div>

        {error && <div className="signup-error">{error}</div>}

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="signup-form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="signup-form-group">
            <label>College / Year</label>
            <input
              type="text"
              placeholder="e.g. XYZ Institute - 2nd Year"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Target Company Preference</label>
            <select
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="signup-select"
            >
              {COMPANIES.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.icon} {company.name} ({company.category} · {company.difficulty})
                </option>
              ))}
            </select>
          </div>

          <div className="signup-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password (min 4 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <label className="signup-terms">
            <input type="checkbox" required />
            I agree to the Terms &amp; Conditions
          </label>

          <button type="submit" className="signup-submit">
            Create Account &amp; Open Dashboard →
          </button>
        </form>

        <p className="login-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <div className="signup-bottom">
          ✨ Your future starts with one step.
        </div>
      </div>
    </div>
  );
}

export default Signup;

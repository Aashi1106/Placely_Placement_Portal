import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCompanyById } from '../data/companiesData';
import './Navbar.css';

function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const targetCompany = user ? getCompanyById(user.targetCompany) : null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">🚀</span>
        <span>Placely</span>
      </Link>

      <div className="nav-links">
        <a href="/#home">Home</a>
        <a href="/#how-it-works">How It Works</a>
        <a href="/#challenges">Challenges</a>
        <a href="/#features">Features</a>
        {isLoggedIn && <Link to="/companies">Companies</Link>}
      </div>

      {/* Show Login & Sign Up ONLY when user is NOT logged in */}
      {!isLoggedIn ? (
        <div className="nav-actions">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        </div>
      ) : (
        <div className="nav-actions">
          <Link to="/companies" className="nav-company-pill" title="Change Target Company">
            🎯 {targetCompany?.name}
          </Link>

          <Link to="/dashboard" className="signup-btn">
            Dashboard →
          </Link>

          <button type="button" className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

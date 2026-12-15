import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCompanyById } from '../data/companiesData';
import './DashboardHeader.css';

function DashboardHeader({ title = 'Dashboard', subtitle = 'YOUR LEARNING SPACE' }) {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const targetCompany = getCompanyById(user?.targetCompany);
  const initial = user?.name ? user.name.trim()[0].toUpperCase() : 'P';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <p className="header-subtitle">{subtitle}</p>
        <h2>{title}</h2>
      </div>

      <div className="header-right">
        <button
          type="button"
          onClick={() => navigate('/companies')}
          style={{
            background: 'rgba(183, 122, 255, 0.14)',
            border: '1px solid var(--border)',
            color: '#e5d5ff',
            padding: '9px 14px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          title="Change Target Company"
        >
          🎯 Target: {targetCompany.name}
        </button>

        <div className="notification-wrapper">
          <button
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <div className="notification-heading">
                <h3>Prep Alerts</h3>
                <span>{targetCompany.name}</span>
              </div>

              <div className="notification-item">
                <span>⚔️</span>
                <div>
                  <h4>{targetCompany.name} Boss Battle</h4>
                  <p>Try the {targetCompany.title} quiz to earn +{targetCompany.reward} XP.</p>
                </div>
              </div>

              <div className="notification-item">
                <span>🔐</span>
                <div>
                  <h4>Escape Room Ready</h4>
                  <p>Practice Technical, Aptitude &amp; HR rounds tailored for you.</p>
                </div>
              </div>

              <div className="notification-item">
                <span>🤝</span>
                <div>
                  <h4>Challenge a Friend</h4>
                  <p>Create a Peer Duel room and test your speed live.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="profile-section" onClick={() => setShowProfile(!showProfile)}>
          <div className="profile-avatar">{initial}</div>

          <div className="profile-info">
            <h4>{user?.name || 'Explorer'}</h4>
            <p>{user?.college || 'Student'}</p>
          </div>

          <span className="profile-arrow">⌄</span>

          {showProfile && (
            <div className="profile-dropdown">
              <h4>My Account</h4>
              <p onClick={() => navigate('/companies')}>🏢 Change Target Company</p>
              <p onClick={() => navigate('/boss-battle')}>⚔️ Boss Battle</p>
              <p onClick={() => navigate('/escape-room')}>🔐 Escape Room</p>
              <p onClick={handleLogout}>🚪 Logout</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;

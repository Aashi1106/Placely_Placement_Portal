import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: '🏠', path: '/dashboard' },
    { name: 'Target Companies', icon: '🏢', path: '/companies' },
    { name: 'Boss Battle (4 Rounds)', icon: '⚔️', path: '/boss-battle' },
    { name: 'Escape Room', icon: '🔐', path: '/escape-room' },
    { name: 'HR Interview', icon: '🎤', path: '/escape-room?room=hr' },
    { name: 'Peer Duels', icon: '🤝', path: '/duel' },
    { name: 'Coding Arena', icon: '💻', path: '/coding' },
    { name: 'Aptitude Lab', icon: '🧠', path: '/aptitude' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-brand" style={{ textDecoration: 'none', display: 'block' }}>
        🚀 <span>Placely</span>
      </Link>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.name}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}

        <button
          type="button"
          onClick={handleLogout}
          className="sidebar-link"
          style={{
            background: 'transparent',
            border: 'none',
            textAlign: 'left',
            cursor: 'pointer',
            marginTop: '8px',
            color: '#ff9e9e'
          }}
        >
          <span className="sidebar-icon">🚪</span>
          <span>Logout</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">💜</div>
        <h3>Keep Growing!</h3>
        <p>Practice daily for your target company and stay interview-ready.</p>
      </div>
    </aside>
  );
}

export default Sidebar;


import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Hero.css';

function Hero() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <span className="hero-badge">
          ✦ YOUR GAMIFIED PLACEMENT PARTNER
        </span>

        <h1>
          Turn Your Placement
          <br />
          Dreams Into <span>Reality.</span>
        </h1>

        <p className="hero-description">
          Prepare smarter, practice better and compete with confidence.
          Your journey towards your dream company starts with Placely.
        </p>

        <div className="hero-buttons">

          <button
            className="hero-primary-btn"
            onClick={() => navigate(isLoggedIn ? '/dashboard' : '/signup')}
          >
            {isLoggedIn ? 'Open Dashboard →' : 'Get Started →'}
          </button>

          <a href="#how-it-works" className="hero-secondary-btn">
            Explore Platform
          </a>

        </div>

        <div className="hero-highlights">
          <div>
            <strong>🎯</strong>
            <span>Smart Practice</span>
          </div>

          <div>
            <strong>⚡</strong>
            <span>Earn XP</span>
          </div>

          <div>
            <strong>🏆</strong>
            <span>Compete & Grow</span>
          </div>
        </div>

      </div>

      <div className="hero-visual">

        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-planet">🚀</div>

        <div className="floating-card card-top">
          <span>⚡</span>
          <div>
            <strong>Daily Challenges</strong>
            <small>Keep improving every day</small>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span>🏆</span>
          <div>
            <strong>Level Up!</strong>
            <small>Your next achievement awaits</small>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;

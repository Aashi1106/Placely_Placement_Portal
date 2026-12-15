
import { useNavigate } from 'react-router-dom';
import './ExploreChallenges.css';

const challenges = [
  {
    icon: '🏆',
    title: 'Boss Battle',
    description: 'Take on company-based challenges and test your placement skills.',
    tag: 'COMPANY PREP',
    color: 'purple',
    path: '/boss-battle'
  },
  {
    icon: '🔐',
    title: 'Escape Room',
    description: 'Solve interview puzzles and unlock your way through each room.',
    tag: 'INTERVIEW PRACTICE',
    color: 'orange',
    path: '/escape-room'
  },
  {
    icon: '⚔️',
    title: 'Peer Duel',
    description: 'Challenge other students and compete to prove your skills.',
    tag: 'COMPETE WITH PEERS',
    color: 'blue',
    path: '/duel'
  }
];

function ExploreChallenges() {
  const navigate = useNavigate();

  return (
    <section className="explore-section" id="challenges">

      <div className="explore-heading">
        <span>✦ EXPLORE AND COMPETE</span>
        <h2>Choose Your <span>Challenge</span></h2>
        <p>
          Push your limits, test your skills and make
          your placement preparation exciting.
        </p>
      </div>

      <div className="explore-grid">
        {challenges.map((challenge) => (
          <div
            className={`explore-card ${challenge.color}`}
            key={challenge.title}
          >
            <div className="explore-card-top">
              <span className="explore-icon">{challenge.icon}</span>
              <span className="explore-tag">{challenge.tag}</span>
            </div>

            <h3>{challenge.title}</h3>
            <p>{challenge.description}</p>

            <button
              onClick={() => navigate(challenge.path)}
            >
              Explore Now →
            </button>
          </div>
        ))}
      </div>

    </section>
  );
}

export default ExploreChallenges;

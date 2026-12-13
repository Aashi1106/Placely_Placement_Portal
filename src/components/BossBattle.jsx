import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COMPANIES } from '../data/companiesData';
import './BossBattle.css';

function BossBattle() {
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  // Show preferred target company first if the student is logged in
  const sortedCompanies = [...COMPANIES].sort((a, b) => {
    if (a.id === user?.targetCompany) return -1;
    if (b.id === user?.targetCompany) return 1;
    return 0;
  });

  return (
    <section className="boss-section" id="boss-battle">
      <div className="boss-heading">
        <span>⚔️ THE ULTIMATE CHALLENGE</span>
        <h2>
          Company <span>Boss Battle</span>
        </h2>
        <p>
          Every dream company has a boss. Practice real placement MCQs for your target company!
        </p>
      </div>

      <div className="boss-grid">
        {sortedCompanies.map((company) => {
          const isTarget = isLoggedIn && user?.targetCompany === company.id;

          return (
            <div
              className={`boss-card ${company.color} ${isTarget ? 'is-target-boss' : ''}`}
              key={company.id}
            >
              <div className="boss-top">
                <span className="boss-icon">{company.icon}</span>
                <span className="boss-difficulty">
                  {isTarget ? '⭐ Your Target' : company.difficulty}
                </span>
              </div>

              <h3>{company.name}</h3>
              <h4>{company.title}</h4>

              <div className="boss-details">
                <span>🎯 {company.rounds.length} Rounds</span>
                <span>🏆 +{company.reward} XP</span>
              </div>

              <button
                type="button"
                className="boss-btn"
                onClick={() => navigate(`/company-challenge/${company.id}`)}
              >
                Enter Battle →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default BossBattle;

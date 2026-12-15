import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import DailyMissions from '../components/DailyMissions';
import { useAuth } from '../context/AuthContext';
import { COMPANIES, getCompanyById } from '../data/companiesData';
import './Dashboard.css';

// Safely read JSON array from localStorage
function readArray(key) {
  try {
    const val = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(val) ? val : [];
  } catch {
    return [];
  }
}

function Dashboard() {
  const { user, updateTargetCompany } = useAuth();
  const navigate = useNavigate();

  const [earnedXP, setEarnedXP] = useState(0);

  // Escape Room, Boss Battle & Peer Duel XP saved in localStorage
  const [escapeXP] = useState(() => Number(localStorage.getItem('placely_escape_xp')) || 0);
  const [bossXP] = useState(() => Number(localStorage.getItem('placely_boss_xp')) || 0);
  const [duelXP] = useState(() => Number(localStorage.getItem('placely_duel_xp')) || 0);

  const totalXP = 1000 + earnedXP + escapeXP + bossXP + duelXP;
  const currentLevel = Math.floor(totalXP / 500) + 1;

  const targetCompany = getCompanyById(user?.targetCompany);

  // Dynamic Career Readiness % (4 pillars x 25% = 100%)
  const aptDone = (Number(localStorage.getItem('placely_brain_booster_progress')) || 0) >= 5;
  const completedRooms = readArray('placely_escape_completed_rooms');
  const completedCompanies = readArray('placely_completed_companies');
  const solvedCodingProblems = readArray('placely_code_explorer_problems');

  const codingDone =
    solvedCodingProblems.length >= 1 || completedRooms.includes('coding') || bossXP > 0;
  const roundsDone = completedCompanies.includes(targetCompany.id);
  const hrOrDuelDone = completedRooms.includes('hr') || duelXP > 0;

  const readinessPercent =
    (aptDone ? 25 : 0) +
    (codingDone ? 25 : 0) +
    (roundsDone ? 25 : 0) +
    (hrOrDuelDone ? 25 : 0);

  return (
    <div className="dashboard-page">
      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content">
          <DashboardHeader />

          <section className="dashboard-welcome">
            <div>
              <span className="dashboard-tag">YOUR CAREER UNIVERSE</span>
              <h1>Welcome Back, {user?.name || 'Explorer'}! 🚀</h1>
              <p>
                Preparing for <strong>{targetCompany.name}</strong> ({targetCompany.title}) · Stay consistent and level up!
              </p>
            </div>

            <div className="welcome-planet">🌎</div>
          </section>

          {/* Target Company Preference & Quick Prep Card */}
          <section className="company-pref-card">
            <div className="company-pref-header">
              <div>
                <span className="dashboard-tag">COMPANY PREFERENCE</span>
                <h2>
                  {targetCompany.icon} Target Company: <span>{targetCompany.name}</span>
                </h2>
                <p className="company-pref-sub">
                  {targetCompany.category} · Difficulty: {targetCompany.difficulty} · Avg Package: {targetCompany.packageRange}
                </p>
              </div>

              <button
                type="button"
                className="company-explore-link"
                onClick={() => navigate('/companies')}
              >
                Compare All Companies →
              </button>
            </div>

            {/* 1-Click Company Preference Pills */}
            <div className="company-pills">
              {COMPANIES.map((company) => (
                <button
                  type="button"
                  key={company.id}
                  className={`company-pill ${
                    company.id === targetCompany.id ? 'active' : ''
                  }`}
                  onClick={() => updateTargetCompany(company.id)}
                >
                  {company.icon} {company.name}
                </button>
              ))}
            </div>

            <div className="company-roadmap-grid">
              <div className="roadmap-box">
                <h4>📋 4 Placement Rounds</h4>
                <ul>
                  {targetCompany.rounds.map((round) => (
                    <li key={round}>{round}</li>
                  ))}
                </ul>
              </div>

              <div className="roadmap-box">
                <h4>🎯 Must-Know Topics</h4>
                <div className="topic-tags">
                  {targetCompany.focusTopics.map((topic) => (
                    <span key={topic} className="topic-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="roadmap-box">
                <h4>💡 Preparation Tips</h4>
                <ul>
                  {targetCompany.prepTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="company-quick-actions">
              <button
                type="button"
                className="quick-btn primary"
                onClick={() => navigate(`/company-challenge/${targetCompany.id}`)}
              >
                ⚔️ Start {targetCompany.name} 4-Round Placement Drive
              </button>

              <button
                type="button"
                className="quick-btn"
                onClick={() => navigate('/escape-room?room=hr')}
              >
                🎤 Practice {targetCompany.name} HR Round
              </button>

              <button
                type="button"
                className="quick-btn"
                onClick={() => navigate('/escape-room')}
              >
                🔐 Escape Room
              </button>

              <button
                type="button"
                className="quick-btn"
                onClick={() => navigate('/duel')}
              >
                🤝 Peer Coding Duel
              </button>
            </div>
          </section>

          <section className="dashboard-stats">
            <div className="stat-card">
              <span>⚡</span>
              <h2>{totalXP.toLocaleString()} XP</h2>
              <p>Total Experience</p>
            </div>

            <div className="stat-card">
              <span>🏆</span>
              <h2>Level {currentLevel}</h2>
              <p>Current Level</p>
            </div>

            <div className="stat-card">
              <span>🎯</span>
              <h2>{targetCompany.name}</h2>
              <p>Preferred Company Track</p>
            </div>
          </section>

          <section className="dashboard-main">
            <DailyMissions onXPChange={setEarnedXP} />

            <div className="dashboard-progress">
              <span className="dashboard-tag">LIVE PROGRESS</span>
              <h2>{targetCompany.name} Readiness</h2>

              <div
                className="progress-circle"
                style={{
                  background: `conic-gradient(var(--primary) ${readinessPercent}%, #34304e ${readinessPercent}%)`
                }}
              >
                <div>
                  <h2>{readinessPercent}%</h2>
                  <span>Ready</span>
                </div>
              </div>

              <div className="readiness-checklist">
                <p className={aptDone ? 'done' : ''}>
                  {aptDone ? '✅' : '⬜'} Aptitude Practice (25%)
                </p>
                <p className={codingDone ? 'done' : ''}>
                  {codingDone ? '✅' : '⬜'} Coding Practice (25%)
                </p>
                <p className={roundsDone ? 'done' : ''}>
                  {roundsDone ? '✅' : '⬜'} {targetCompany.name} 4-Round Drive (25%)
                </p>
                <p className={hrOrDuelDone ? 'done' : ''}>
                  {hrOrDuelDone ? '✅' : '⬜'} HR Round or Peer Duel (25%)
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;

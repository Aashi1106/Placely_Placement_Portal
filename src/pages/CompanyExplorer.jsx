import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import { useAuth } from '../context/AuthContext';
import { COMPANIES } from '../data/companiesData';
import './CompanyExplorer.css';

function CompanyExplorer() {
  const { user, updateTargetCompany } = useAuth();
  const navigate = useNavigate();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');

  const searchText = search.toLowerCase();

  const filteredCompanies = COMPANIES.filter((company) => {
    const matchesCategory =
      categoryFilter === 'All' || company.category === categoryFilter;
    const matchesSearch =
      company.name.toLowerCase().includes(searchText) ||
      company.focusTopics.some((topic) => topic.toLowerCase().includes(searchText));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="dashboard-page">
      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content">
          <DashboardHeader
            title="Target Companies"
            subtitle="PICK YOUR PLACEMENT GOAL"
          />

          <section className="explorer-controls">
            <div className="explorer-filters">
              {['All', 'Service-Based', 'Product-Based'].map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`filter-pill ${categoryFilter === category ? 'active' : ''}`}
                  onClick={() => setCategoryFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <input
              type="text"
              className="explorer-search"
              placeholder="Search company or topic (e.g. Amazon, SQL)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </section>

          <section className="explorer-grid">
            {filteredCompanies.map((company) => {
              const isTarget = user?.targetCompany === company.id;

              return (
                <div
                  key={company.id}
                  className={`explorer-card ${isTarget ? 'is-target' : ''}`}
                >
                  <div className="explorer-card-top">
                    <span className="explorer-icon">{company.icon}</span>
                    <span className="explorer-badge">
                      {isTarget ? '⭐ Your Target' : company.category}
                    </span>
                  </div>

                  <h3>{company.name}</h3>
                  <p className="explorer-role">{company.title}</p>

                  <div className="explorer-meta">
                    <span>⚡ {company.difficulty}</span>
                    <span>💼 {company.packageRange}</span>
                    <span>🏆 +{company.reward} XP</span>
                  </div>

                  <p className="explorer-section-label">Key Topics:</p>
                  <div className="explorer-topics">
                    {company.focusTopics.map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>

                  <div className="explorer-card-actions">
                    <button
                      type="button"
                      className={`pref-btn ${isTarget ? 'selected' : ''}`}
                      onClick={() => updateTargetCompany(company.id)}
                    >
                      {isTarget ? '✓ Preferred Target' : 'Set as Target'}
                    </button>

                    <button
                      type="button"
                      className="battle-btn"
                      onClick={() => navigate(`/company-challenge/${company.id}`)}
                    >
                      Boss Battle →
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}

export default CompanyExplorer;

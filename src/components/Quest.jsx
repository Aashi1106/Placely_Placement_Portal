
import './Quest.css';

const missions = [
  {
    icon: '🧠',
    title: 'Brain Booster',
    description: 'Solve 5 aptitude questions and sharpen your logic.',
    reward: '+100 XP',
    progress: 3,
    total: 5,
    level: 'Easy'
  },
  {
    icon: '💻',
    title: 'Code Explorer',
    description: 'Solve 2 coding problems to improve your skills.',
    reward: '+200 XP',
    progress: 1,
    total: 2,
    level: 'Medium'
  },
  {
    icon: '📚',
    title: 'Knowledge Hunter',
    description: 'Revise one core subject topic today.',
    reward: '+150 XP',
    progress: 0,
    total: 1,
    level: 'Easy'
  }
];

function Quest() {
  return (
    <section className="quest-section" id="challenges">

      <div className="quest-header">
        <div>
          <span className="quest-tag">✦ LEVEL UP YOUR SKILLS</span>
          <h2>Today's <span>Quests</span></h2>
          <p>Complete missions. Earn XP. Get closer to your dream job.</p>
        </div>

        <div className="xp-box">
          <span>⚡ YOUR XP</span>
          <h2>450 XP</h2>
          <small>Level 04 · Skill Explorer</small>
        </div>
      </div>

      <div className="quest-list">
        {missions.map((mission, index) => (
          <div className="quest-card" key={index}>

            <div className="quest-icon">
              {mission.icon}
            </div>

            <div className="quest-info">
              <div className="quest-title-row">
                <h3>{mission.title}</h3>
                <span className="quest-level">{mission.level}</span>
              </div>

              <p>{mission.description}</p>

              <div className="progress-info">
                <span>Progress</span>
                <span>{mission.progress}/{mission.total}</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${(mission.progress / mission.total) * 100}%`
                  }}
                ></div>
              </div>
            </div>

            <div className="quest-reward">
              <span>🏆</span>
              <strong>{mission.reward}</strong>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Quest;

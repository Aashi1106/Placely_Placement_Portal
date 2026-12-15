
import { useState, useEffect } from 'react';
import './DailyMissions.css';

function DailyMissions({ onXPChange }) {
  // Brain Booster Progress
  const [progress, setProgress] = useState(() =>
    Number(localStorage.getItem('placely_brain_booster_progress')) || 0
  );

  // Code Explorer Progress
  const [codeProgress, setCodeProgress] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('placely_code_explorer_problems') || '[]'
      );

      return Array.isArray(saved) ? Math.min(saved.length, 2) : 0;
    } catch {
      return 0;
    }
  });

  const brainCompleted = progress >= 5;
  const codeCompleted = codeProgress >= 2;

  const brainXP = brainCompleted ? 100 : 0;
  const codeXP = codeCompleted ? 150 : 0;

  const earnedXP = brainXP + codeXP;

  // Update Dashboard XP
  useEffect(() => {
    if (onXPChange) {
      onXPChange(earnedXP);
    }
  }, [earnedXP, onXPChange]);

  const missions = [
    {
      id: 1,
      title: 'Brain Booster',
      description: 'Solve 5 aptitude questions',
      xp: 100,
      icon: '🧠',
      completed: brainCompleted,
      progress: Math.min(progress, 5),
      total: 5
    },
    {
      id: 2,
      title: 'Code Explorer',
      description: 'Run 2 different coding problems successfully',
      xp: 150,
      icon: '💻',
      completed: codeCompleted,
      progress: codeProgress,
      total: 2
    },
    {
      id: 3,
      title: 'Knowledge Hunter',
      description: 'Complete one learning topic',
      xp: 100,
      icon: '📚',
      completed: false
    }
  ];

  const completedCount = missions.filter(
    mission => mission.completed
  ).length;

  return (
    <div className="daily-missions">

      <div className="mission-header">
        <div>
          <p className="section-label">DAILY MISSIONS</p>
          <h2>Today's Quests 🎮</h2>
        </div>

        <span>{completedCount}/3 Completed</span>
      </div>

      {missions.map(mission => (
        <div
          className={`mission-item ${
            mission.completed ? 'mission-completed' : ''
          }`}
          key={mission.id}
        >

          <span className="mission-icon">
            {mission.icon}
          </span>

          <div className="mission-details">
            <h3>{mission.title}</h3>
            <p>{mission.description}</p>

            {mission.total && (
              <p>
                Progress: {mission.progress}/{mission.total}
                {mission.completed ? ' ✓' : ''}
              </p>
            )}
          </div>

          <div className="mission-action">
            <span>+{mission.xp} XP</span>

            <button disabled={!mission.completed}>
              {mission.completed ? 'Completed ✓' : 'In Progress'}
            </button>
          </div>

        </div>
      ))}

      <div className="mission-reward">
        🏆 Total XP Earned: <strong>{earnedXP} XP</strong>
      </div>

    </div>
  );
}

export default DailyMissions;

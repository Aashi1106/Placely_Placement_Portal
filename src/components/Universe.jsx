
import './Universe.css';

const journeys = [
  {
    number: '01',
    icon: '📚',
    name: 'Learn',
    description: 'Build strong foundations in aptitude, coding, DSA and core subjects.',
    detail: 'Learn at your own pace',
    color: 'purple'
  },
  {
    number: '02',
    icon: '💻',
    name: 'Practice',
    description: 'Solve coding challenges, attempt mock tests and compete with others.',
    detail: 'Practice and earn XP',
    color: 'orange'
  },
  {
    number: '03',
    icon: '🚀',
    name: 'Get Placed',
    description: 'Prepare for company assessments and become confident for interviews.',
    detail: 'Move closer to your dream job',
    color: 'blue'
  }
];

function Universe() {
  return (
    <section className="universe-section" id="how-it-works">

      <div className="universe-heading">
        <span>✦ YOUR JOURNEY STARTS HERE</span>
        <h2>How <span>Placely</span> Works</h2>
        <p>
          A simple journey to help you prepare, practice
          and move closer to your dream placement.
        </p>
      </div>

      <div className="journey-grid">
        {journeys.map((journey) => (
          <div
            className={`journey-card ${journey.color}`}
            key={journey.number}
          >
            <div className="journey-top">
              <span className="journey-number">{journey.number}</span>
              <span className="journey-icon">{journey.icon}</span>
            </div>

            <h3>{journey.name}</h3>

            <p>{journey.description}</p>

            <div className="journey-bottom">
              <span>{journey.detail}</span>
              <span className="journey-arrow">↗</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Universe;

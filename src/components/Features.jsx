
import './Features.css';

const features = [
  {
    icon: '🎯',
    title: 'Smart Preparation',
    description: 'Prepare for placements with aptitude, coding, DSA and company-specific practice.',
    tag: 'LEARN & PREPARE'
  },
  {
    icon: '⚡',
    title: 'Gamified Learning',
    description: 'Stay motivated with daily missions, XP rewards, achievements and friendly competition.',
    tag: 'LEARN & GROW'
  },
  {
    icon: '🏆',
    title: 'Placement Readiness',
    description: 'Track your progress and build confidence for company assessments and interviews.',
    tag: 'ACHIEVE YOUR GOAL'
  }
];

function Features() {
  return (
    <section className="features-section" id="features">

      <div className="features-heading">
        <span>✦ WHY CHOOSE PLACELY?</span>
        <h2>Everything You Need to <span>Get Placed</span></h2>
        <p>
          Learn smarter, practice consistently and move
          one step closer to your dream career.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <span className="feature-tag">{feature.tag}</span>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <span className="feature-arrow">↗</span>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Features;

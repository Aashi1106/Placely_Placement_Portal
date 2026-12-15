
import './Testimonials.css';

function Testimonials() {
  const reviews = [
    {
      name: 'Aarav Sharma',
      role: 'CSE Student',
      avatar: '👨‍💻',
      review:
        'Placely makes placement preparation feel more engaging with daily missions and rewards.',
      rating: '★★★★★'
    },
    {
      name: 'Priya Verma',
      role: 'Engineering Student',
      avatar: '👩‍🎓',
      review:
        'Company challenges and coding practice provide a structured way to prepare.',
      rating: '★★★★★'
    },
    {
      name: 'Rahul Mehta',
      role: 'Aspiring Developer',
      avatar: '🧑‍🚀',
      review:
        'The XP system and daily missions make consistent practice more exciting.',
      rating: '★★★★★'
    }
  ];

  return (
    <section className="testimonials page-container" id="about">

      <div className="testimonial-heading">
        <span className="section-tag">WHAT MAKES PLACELY SPECIAL?</span>

        <h2 className="section-title">
          A Better Way to <span>Prepare</span>
        </h2>

        <p>
          Discover a more engaging way to learn, practice
          and prepare for your dream placement.
        </p>
      </div>

      <div className="testimonial-grid">
        {reviews.map((item) => (
          <div className="testimonial-card" key={item.name}>

            <div className="review-top">
              <span className="review-avatar">{item.avatar}</span>
              <span className="review-stars">{item.rating}</span>
            </div>

            <p className="review-text">"{item.review}"</p>

            <div className="review-user">
              <div>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      <p className="testimonial-note">
        Sample student experiences for demonstration purposes.
      </p>

    </section>
  );
}

export default Testimonials;

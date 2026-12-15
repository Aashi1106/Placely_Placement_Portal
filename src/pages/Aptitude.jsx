
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Aptitude.css';

const API_BASE = 'https://aptitude-gold.vercel.app';

const topics = [
  {
    category: 'Quantitative Aptitude',
    icon: '📊',
    items: [
      { name: 'Percentages', id: 'percentages', api: null },
      { name: 'Profit & Loss', id: 'profit_loss', api: 'ProfitAndLoss' },
      { name: 'Ratio & Proportion', id: 'ratio', api: null },
      { name: 'Time & Work', id: 'time_work', api: null },
      { name: 'Time, Speed & Distance', id: 'speed_distance', api: 'SpeedTimeDistance' },
      { name: 'Simple Interest', id: 'simple_interest', api: 'SimpleInterest' },
      { name: 'Mixtures & Alligation', id: 'mixtures', api: 'MixtureAndAlligation' },
      { name: 'Pipes & Cisterns', id: 'pipes', api: 'PipesAndCistern' },
      { name: 'Problems on Ages', id: 'ages', api: 'Age' },
      { name: 'Number System', id: 'number_system', api: null },
      { name: 'Probability', id: 'probability', api: null },
      { name: 'Permutation & Combination', id: 'permutation', api: 'PermutationAndCombination' }
    ]
  },
  {
    category: 'Logical Reasoning',
    icon: '🧩',
    items: [
      { name: 'Number & Letter Series', id: 'logical_series', api: null },
      { name: 'Coding & Decoding', id: 'coding_decoding', api: null },
      { name: 'Blood Relations', id: 'blood_relations', api: null },
      { name: 'Direction Sense', id: 'directions', api: null },
      { name: 'Seating Arrangement', id: 'seating', api: null },
      { name: 'Syllogisms', id: 'syllogisms', api: null },
      { name: 'Puzzles', id: 'puzzles', api: null },
      { name: 'Clocks & Calendars', id: 'calendars', api: 'Calendar' }
    ]
  },
  {
    category: 'Data Interpretation',
    icon: '📈',
    items: [
      { name: 'Tables', id: 'tables', api: null },
      { name: 'Bar Graphs', id: 'bar_graphs', api: null },
      { name: 'Pie Charts', id: 'pie_charts', api: null },
      { name: 'Line Graphs', id: 'line_graphs', api: null },
      { name: 'Caselets', id: 'caselets', api: null }
    ]
  },
  {
    category: 'Verbal Ability',
    icon: '📚',
    items: [
      { name: 'Reading Comprehension', id: 'reading', api: null },
      { name: 'Synonyms & Antonyms', id: 'vocabulary', api: null },
      { name: 'Sentence Correction', id: 'sentence_correction', api: null },
      { name: 'Error Spotting', id: 'error_spotting', api: null },
      { name: 'Para Jumbles', id: 'para_jumbles', api: null }
    ]
  }
];

const allTopics = topics.flatMap(group => group.items);

function Aptitude() {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);

const [brainBoosterProgress, setBrainBoosterProgress] = useState(() => {
  return Number(
    localStorage.getItem('placely_brain_booster_progress')
  ) || 0;
});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);

  const currentTopic = allTopics.find(
    topic => topic.id === selectedTopic
  );

  // Load a fresh question whenever topic changes or user clicks refresh
  useEffect(() => {
    let ignore = false;

    async function loadQuestion() {
      setQuestion(null);
      setSelectedAnswer('');
      setIsChecked(false);
      setError('');

      // Check whether the selected topic has an API
      if (selectedTopic !== 'all' && !currentTopic?.api) {
        setLoading(false);
        setError(
          'Questions for this topic are not connected yet. We are working on adding a reliable question source.'
        );
        return;
      }

      setLoading(true);

      try {
        const endpoint =
          selectedTopic === 'all'
            ? `${API_BASE}/Random`
            : `${API_BASE}/${currentTopic.api}`;

        const response = await fetch(endpoint);

        if (!response.ok) {
          throw new Error(
            `Unable to load questions. Server returned ${response.status}.`
          );
        }

        const data = await response.json();

        const result = Array.isArray(data) ? data[0] : data;

        if (
          !result ||
          typeof result.question !== 'string' ||
          !Array.isArray(result.options) ||
          !result.answer
        ) {
          throw new Error(
            'The question source returned an unexpected format.'
          );
        }

        if (!ignore) {
          setQuestion(result);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.message ||
            'Something went wrong while loading questions.'
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadQuestion();

    return () => {
      ignore = true;
    };
  }, [selectedTopic, refresh]);

  // Select a topic
  function chooseTopic(topicId) {
    setSelectedTopic(topicId);
  }

  // Check selected answer

function checkAnswer() {
  if (!selectedAnswer || isChecked || !question) return;

  setIsChecked(true);
  setAttempted(previous => previous + 1);

  const isCorrect =
    selectedAnswer.trim().toLowerCase() ===
    String(question.answer).trim().toLowerCase();

  if (isCorrect) {
    setScore(previous => previous + 1);

    const currentProgress = Number(
      localStorage.getItem('placely_brain_booster_progress')
    ) || 0;

    if (currentProgress < 5) {
      const updatedProgress = currentProgress + 1;

      localStorage.setItem(
        'placely_brain_booster_progress',
        String(updatedProgress)
      );

      setBrainBoosterProgress(updatedProgress);

      if (updatedProgress === 5) {
        localStorage.setItem(
          'placely_brain_booster_completed',
          'true'
        );
      }
    }
  }
}


  // Load next question
  function nextQuestion() {
    setRefresh(previous => previous + 1);
  }

  const accuracy = attempted
    ? Math.round((score / attempted) * 100)
    : 0;

  return (
    <>
      <Navbar />

      <main className="aptitude-page">

        {/* HERO SECTION */}
        <section className="aptitude-hero">
          <div className="aptitude-hero-content">

            <span className="aptitude-eyebrow">
              PLACEMENT PREPARATION • PRACTICE ARENA
            </span>

            <h1>
              Master Your <span>Aptitude.</span>
            </h1>

            <p>
              Strengthen your problem-solving skills with topic-wise
              practice and placement-focused questions.
            </p>

            <a href="#aptitude-topics" className="aptitude-start-btn">
              Explore Topics →
            </a>

          </div>

          <div className="aptitude-hero-visual">
            <div className="aptitude-visual-icon">🧠</div>
            <span>Think. Practice. Improve.</span>
          </div>
        </section>

        {/* PERFORMANCE STATS */}
        <section className="aptitude-stats">

          <div className="aptitude-stat-card">
            <span>📝</span>
            <div>
              <h3>{attempted}</h3>
              <p>Attempted</p>
            </div>
          </div>

          <div className="aptitude-stat-card">
            <span>🎯</span>
            <div>
              <h3>{score}</h3>
              <p>Correct Answers</p>
            </div>
          </div>

          <div className="aptitude-stat-card">
            <span>📈</span>
            <div>
              <h3>{accuracy}%</h3>
              <p>Accuracy</p>
            </div>
          </div>

        </section>

        {/* TOPICS SECTION */}
        <section
          className="aptitude-topics-section"
          id="aptitude-topics"
        >

          <div className="aptitude-section-heading">
            <span>YOUR LEARNING PATH</span>
            <h2>Explore Aptitude Topics</h2>
            <p>
              Choose a topic and start improving one concept at a time.
            </p>
          </div>

          <button
            className={`aptitude-mixed-btn ${
              selectedTopic === 'all' ? 'active' : ''
            }`}
            onClick={() => chooseTopic('all')}
          >
            🌟 Mixed Practice — All Topics
          </button>

          <div className="aptitude-topic-groups">

            {topics.map(group => (
              <div
                className="aptitude-topic-group"
                key={group.category}
              >

                <h3>
                  <span>{group.icon}</span>
                  {group.category}
                </h3>

                <div className="aptitude-topic-grid">

                  {group.items.map(topic => (
                    <button
                      key={topic.id}
                      className={`aptitude-topic-card ${
                        selectedTopic === topic.id ? 'active' : ''
                      }`}
                      onClick={() => chooseTopic(topic.id)}
                    >
                      <span>{topic.name}</span>
                      <span>→</span>
                    </button>
                  ))}

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* QUESTION ARENA */}
        <section className="aptitude-practice-section" id="practice">

          <div className="aptitude-section-heading">
            <span>TIME TO PRACTICE</span>
            <h2>Question Arena</h2>

            <p>
              {selectedTopic === 'all'
                ? 'Practice a randomly selected aptitude question.'
                : currentTopic?.name || 'Choose a topic to begin.'}
            </p>
          </div>
<div className="brain-booster-progress">
  🧠 Brain Booster: {Math.min(brainBoosterProgress, 5)}/5 correct answers
</div>
          <div className="aptitude-question-card">

            <div className="aptitude-question-top">
              <span>YOUR PRACTICE SESSION</span>

              <button
                onClick={nextQuestion}
                disabled={loading}
                className="aptitude-refresh-btn"
              >
                ↻ Fresh Question
              </button>
            </div>

            {/* LOADING */}
            {loading && (
              <div className="aptitude-message">
                <div className="aptitude-loader"></div>
                <p>Finding your next question...</p>
              </div>
            )}

            {/* ERROR */}
            {!loading && error && (
              <div className="aptitude-message">
                <span>💡</span>
                <p>{error}</p>

                <button onClick={nextQuestion}>
                  Try Again
                </button>
              </div>
            )}

            {/* QUESTION */}
            {!loading && question && (
              <>
                <div className="aptitude-question-content">

                  <span className="aptitude-question-label">
                    QUESTION
                  </span>

                  <h3>{question.question}</h3>

                  <div className="aptitude-options">

                    {question.options.map((option, index) => {
                      const optionText = String(option);

                      const isCorrect =
                        optionText.trim().toLowerCase() ===
                        String(question.answer).trim().toLowerCase();

                      let optionClass = '';

                      if (isChecked && isCorrect) {
                        optionClass = 'correct';
                      } else if (
                        isChecked &&
                        selectedAnswer === optionText &&
                        !isCorrect
                      ) {
                        optionClass = 'wrong';
                      } else if (selectedAnswer === optionText) {
                        optionClass = 'selected';
                      }

                      return (
                        <button
                          key={index}
                          className={`aptitude-option ${optionClass}`}
                          onClick={() =>
                            !isChecked && setSelectedAnswer(optionText)
                          }
                          disabled={isChecked}
                        >
                          <span>
                            {String.fromCharCode(65 + index)}
                          </span>

                          {optionText}
                        </button>
                      );
                    })}

                  </div>

                  {/* ANSWER EXPLANATION */}
                  {isChecked && (
                    <div className="aptitude-explanation">

                      <h4>
                        {selectedAnswer.trim().toLowerCase() ===
                        String(question.answer).trim().toLowerCase()
                          ? '✓ Correct Answer!'
                          : '✗ Not Quite!'}
                      </h4>

                      <p>
                        <strong>Correct answer:</strong>{' '}
                        {question.answer}
                      </p>

                      <p>
                        {question.explanation ||
                          'No explanation is available for this question.'}
                      </p>

                    </div>
                  )}

                </div>

                {/* QUESTION ACTIONS */}
                <div className="aptitude-question-actions">

                  {!isChecked ? (
                    <button
                      onClick={checkAnswer}
                      disabled={!selectedAnswer}
                    >
                      Check Answer →
                    </button>
                  ) : (
                    <button onClick={nextQuestion}>
                      Next Question →
                    </button>
                  )}

                </div>
              </>
            )}

          </div>

          <p className="aptitude-source-note">
            Question source: Aptitude API. Questions are fetched
            from an external open-source project.
          </p>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Aptitude;

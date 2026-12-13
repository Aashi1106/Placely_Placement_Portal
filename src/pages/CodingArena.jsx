
import { useState, useEffect } from 'react';
import CodeWorkspace from '../components/CodeWorkspace';
import './CodingArena.css';

const API_URL =
  'https://oj-api.gdst.dev/api/v1/problems/leetcode?page=1&per_page=30';

function CodingArena() {
  const [problems, setProblems] = useState([]);
  const [topic, setTopic] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('API request failed');
        }

        const data = await response.json();

        if (!Array.isArray(data.data)) {
          throw new Error('Invalid API response');
        }

        setProblems(data.data);

      } catch (err) {
        console.error(err);
        setError('Unable to load problems. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  // topic list is made from the tags of all problems
  const topics = [
    'All',
    ...new Set(
      problems.flatMap(problem => problem.tags || [])
    )
  ];

  const filteredProblems = problems.filter(problem => {
    const matchesTopic =
      topic === 'All' || (problem.tags || []).includes(topic);

    const matchesSearch =
      problem.title.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      difficulty === 'All' || problem.difficulty === difficulty;

    return matchesTopic && matchesSearch && matchesDifficulty;
  });

  return (
    <div className="coding-arena">

      <h1>Coding Arena</h1>
      <p>Choose a topic and practice at your own level.</p>

      {loading ? (
        <h3>Loading questions...</h3>
      ) : error ? (
        <h3>{error}</h3>
      ) : (

        <div className="arena-content">

          {selectedProblem ? (

            <CodeWorkspace
              question={selectedProblem}
              onBack={() => setSelectedProblem(null)}
            />

          ) : (

            <>

              <input
                type="text"
                className="problem-search"
                placeholder="Search coding questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <h2>Explore Topics</h2>

              <div className="topic-list">
                {topics.map(item => (
                  <button
                    key={item}
                    className={topic === item ? 'active-topic' : ''}
                    onClick={() => setTopic(item)}
                  >
                    {item === 'All'
                      ? 'All Topics'
                      : item.replace(/\b\w/g, char =>
                          char.toUpperCase()
                        )}
                  </button>
                ))}
              </div>

              <div className="difficulty-section">
                <h2>Difficulty</h2>

                <div className="difficulty-buttons">
                  {['All', 'Easy', 'Medium', 'Hard'].map(item => (
                    <button
                      key={item}
                      className={`difficulty-btn ${
                        difficulty === item ? 'active' : ''
                      } ${item.toLowerCase()}`}
                      onClick={() => setDifficulty(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="problem-heading">
                <h2>Practice Problems</h2>
                <span>
                  {filteredProblems.length} questions found
                </span>
              </div>

              <div className="problem-list">

                {filteredProblems.map(problem => {

                  const level = problem.difficulty || 'Unknown';

                  return (
                    <div
                      className="problem-card"
                      key={problem.id}
                    >

                      <div className="problem-info">

                        <h3>{problem.title}</h3>

                        <div className="problem-tags">
                          {(problem.tags || []).slice(0, 4).map(tag => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>

                        <p>
                          Acceptance Rate:{' '}
                          {Number(problem.ac_rate).toFixed(1)}%
                        </p>

                      </div>

                      <div className="problem-action">

                        <span
                          className={`level-tag ${level.toLowerCase()}`}
                        >
                          {level}
                        </span>

                        <button
                          onClick={() => setSelectedProblem(problem)}
                        >
                          Solve Now →
                        </button>

                      </div>

                    </div>
                  );
                })}

                {filteredProblems.length === 0 && (
                  <p className="no-problems">
                    No questions found. Try another topic or difficulty.
                  </p>
                )}

              </div>

            </>
          )}

        </div>
      )}

    </div>
  );
}

export default CodingArena;

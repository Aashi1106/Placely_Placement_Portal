import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  EXTRA_APTITUDE_POOL,
  EXTRA_TECH_POOL,
  getCompanyById,
  pickFreshQuestions,
  pickNextCodingProblem
} from '../data/companiesData';
import SimpleCodeRunner from './SimpleCodeRunner';
import './EscapeRoom.css';

const API_BASE = 'https://aptitude-gold.vercel.app';

const rooms = [
  {
    id: 'aptitude',
    icon: '🧠',
    name: 'Aptitude Lockdown',
    description: 'Solve logical puzzles and unlock the first door.',
    questions: '5 Questions',
    total: 5,
    difficulty: 'Easy',
    color: 'orange'
  },
  {
    id: 'coding',
    icon: '🧑‍💻',
    name: 'Coding Breakout',
    description: 'Write real code & pass test cases to unlock the coding door.',
    questions: '1 Coding Problem',
    total: 1,
    difficulty: 'Medium',
    color: 'purple'
  },
  {
    id: 'technical',
    icon: '💻',
    name: 'Technical Interview',
    description: 'Crack OOPS, DBMS, DSA and programming questions.',
    questions: '5 Questions',
    total: 5,
    difficulty: 'Medium',
    color: 'purple'
  },
  {
    id: 'hr',
    icon: '🎤',
    name: 'HR Interview Room',
    description: 'Face company-specific HR questions and prove your confidence.',
    questions: '5 Questions',
    total: 5,
    difficulty: 'Hard',
    color: 'blue'
  }
];

const decodeHTML = (text) => {
  const element = document.createElement('textarea');
  element.innerHTML = text;
  return element.value;
};

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

const getHrQuestions = (company) =>
  shuffle(company.escapeHrQuestions).map((q) => ({ question: q }));

function EscapeRoomContent({ initialRoomId, onClearRoomParam }) {
  const { user, isLoggedIn } = useAuth();
  const targetCompany = getCompanyById(user?.targetCompany);

  const initialRoom = rooms.find((r) => r.id === initialRoomId) || null;

  const [activeRoom, setActiveRoom] = useState(initialRoom);
  // questions are saved in state so the API isn't called on every click
  const [roomQuestions, setRoomQuestions] = useState(() =>
    initialRoom?.id === 'hr' ? getHrQuestions(targetCompany) : []
  );
  const [codingProblem, setCodingProblem] = useState(() =>
    initialRoom?.id === 'coding'
      ? pickNextCodingProblem(targetCompany.codingProblems, 'placely_escape_code_idx')
      : null
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [hrResponse, setHrResponse] = useState('');
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);

  const [completedRooms, setCompletedRooms] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('placely_escape_completed_rooms')) || []
      );
    } catch {
      return [];
    }
  });

  async function loadRoomQuestions(room) {
    setSelectedAnswer('');
    setHrResponse('');
    setChecked(false);
    setError('');

    if (room.id === 'coding') {
      setCodingProblem(
        pickNextCodingProblem(targetCompany.codingProblems, 'placely_escape_code_idx')
      );
      setLoading(false);
      return;
    }

    if (room.id === 'hr') {
      setRoomQuestions(getHrQuestions(targetCompany));
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      if (room.id === 'technical') {
        try {
          const response = await fetch(
            'https://opentdb.com/api.php?amount=5&category=18&type=multiple'
          );
          if (response.ok) {
            const data = await response.json();
            if (data.response_code === 0 && data.results.length >= 5) {
              const formatted = data.results.map((item) => {
                const answer = decodeHTML(item.correct_answer);
                return {
                  question: decodeHTML(item.question),
                  answer,
                  options: shuffle([
                    answer,
                    ...item.incorrect_answers.map(decodeHTML)
                  ])
                };
              });
              setRoomQuestions(formatted);
              return;
            }
          }
        } catch {
          // Fallback to unseen local pool below
        }

        const freshTech = pickFreshQuestions(
          [...targetCompany.bossQuestions, ...EXTRA_TECH_POOL],
          5,
          'placely_escape_seen_tech'
        );
        setRoomQuestions(freshTech);
      } else if (room.id === 'aptitude') {
        try {
          const res = await fetch(`${API_BASE}/Random`);
          if (res.ok) {
            const first = await res.json();
            const parsed = Array.isArray(first) ? first[0] : first;
            if (parsed?.question && Array.isArray(parsed?.options) && parsed?.answer) {
              const localExtra = pickFreshQuestions(
                [...targetCompany.aptitudeQuestions, ...EXTRA_APTITUDE_POOL],
                4,
                'placely_escape_seen_apt'
              );
              setRoomQuestions([parsed, ...localExtra]);
              return;
            }
          }
        } catch {
          // Fallback to unseen local pool below
        }

        const freshApt = pickFreshQuestions(
          [...targetCompany.aptitudeQuestions, ...EXTRA_APTITUDE_POOL],
          5,
          'placely_escape_seen_apt'
        );
        setRoomQuestions(freshApt);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function startRoom(room) {
    setActiveRoom(room);
    setQuestionIndex(0);
    setScore(0);
    setFinished(false);
    loadRoomQuestions(room);
  }

  const question = roomQuestions[questionIndex];
  const isCorrect =
    question &&
    selectedAnswer.trim().toLowerCase() === String(question.answer).trim().toLowerCase();

  function checkAnswer() {
    if (!selectedAnswer || checked || !question) return;

    setChecked(true);

    if (isCorrect) {
      setScore((previous) => previous + 1);
    }
  }

  function completeRoom() {
    const savedRooms = JSON.parse(
      localStorage.getItem('placely_escape_completed_rooms') || '[]'
    );

    const updatedRooms = [...new Set([...savedRooms, activeRoom.id])];
    setCompletedRooms(updatedRooms);

    localStorage.setItem(
      'placely_escape_completed_rooms',
      JSON.stringify(updatedRooms)
    );

    const allCompleted = rooms.every((room) => updatedRooms.includes(room.id));
    if (allCompleted) {
      localStorage.setItem('placely_escape_xp', '500');
    }

    setFinished(true);
  }

  function nextQuestion() {
    if (questionIndex + 1 >= activeRoom.total) {
      completeRoom();
      return;
    }

    setQuestionIndex((prev) => prev + 1);
    setSelectedAnswer('');
    setHrResponse('');
    setChecked(false);
  }

  function leaveRoom() {
    setActiveRoom(null);
    setRoomQuestions([]);
    setError('');
    setFinished(false);
    onClearRoomParam();
  }

  return (
    <section className="escape-section" id="escape-room">
      <div className="escape-heading">
        <span>🔐 THINK FAST. ESCAPE SMART.</span>
        <h2>
          Interview <span>Escape Room</span>
        </h2>
        <p>
          {isLoggedIn
            ? `Tailored for your target company: ${targetCompany.icon} ${targetCompany.name}. Unlock all 4 placement rooms!`
            : 'Crack Aptitude, Coding, Technical & HR rooms to unlock your dream offer!'}
        </p>
      </div>

      {!activeRoom ? (
        <>
          <div className="escape-banner">
            <div className="escape-banner-content">
              <span className="escape-label">
                {isLoggedIn
                  ? `${targetCompany.name.toUpperCase()} TRACK`
                  : 'YOUR NEXT MISSION'}
              </span>
              <h3>Can You Beat All 4 Interview Rooms?</h3>
              <p>
                Aptitude, Real Coding, Technical Interview, and HR Round stand
                between you and your offer letter!
              </p>
              <div className="escape-reward">
                🏆 Complete all 4 rooms · Earn 500 XP ({completedRooms.length}/4
                unlocked)
              </div>
            </div>

            <div className="escape-illustration">🚪</div>
          </div>

          <div className="escape-grid">
            {rooms.map((room) => {
              const isDone = completedRooms.includes(room.id);

              return (
                <div className={`escape-card ${room.color}`} key={room.id}>
                  <div className="escape-card-top">
                    <span>{room.icon}</span>
                    <span className="escape-lock">{isDone ? '✅' : '🔒'}</span>
                  </div>

                  <h3>{room.name}</h3>
                  <p>{room.description}</p>

                  <div className="escape-meta">
                    <span>❓ {room.questions}</span>
                    <span>⚡ {room.difficulty}</span>
                  </div>

                  <button className="escape-btn" onClick={() => startRoom(room)}>
                    {isDone ? 'Replay Room →' : 'Enter Room →'}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="escape-active-room">
          <button className="escape-back-btn" onClick={leaveRoom}>
            ← Back to Rooms
          </button>

          <div className="escape-question-box">
            <span className="escape-label">
              {isLoggedIn
                ? `${targetCompany.name.toUpperCase()} ROOM`
                : 'ROOM UNLOCKED'}
            </span>

            <h2>
              {activeRoom.icon} {activeRoom.name}
            </h2>

            {!finished && activeRoom.id !== 'coding' && (
              <div className="escape-progress">
                Question {questionIndex + 1} of {activeRoom.total}
                <div className="escape-progress-track">
                  <div
                    className="escape-progress-fill"
                    style={{
                      width: `${((questionIndex + 1) / activeRoom.total) * 100}%`
                    }}
                  />
                </div>
              </div>
            )}

            {loading && <p>🔄 Loading fresh questions...</p>}

            {!loading && error && (
              <div className="escape-feedback">
                <p>{error}</p>
                <button
                  className="escape-action-btn"
                  onClick={() => loadRoomQuestions(activeRoom)}
                >
                  Try Again
                </button>
              </div>
            )}

            {!loading && finished && (
              <div className="escape-result">
                <h2>🎉 Room Unlocked!</h2>
                {activeRoom.id === 'hr' ? (
                  <p>
                    Great job practicing {targetCompany.name} HR interview
                    questions!
                  </p>
                ) : activeRoom.id === 'coding' && codingProblem ? (
                  <p>
                    Awesome coding! You passed {score}/{codingProblem.testCases.length}{' '}
                    test cases!
                  </p>
                ) : (
                  <p>
                    Your score: {score} / {activeRoom.total}
                  </p>
                )}
                <button className="escape-action-btn" onClick={leaveRoom}>
                  Explore Other Rooms
                </button>
              </div>
            )}

            {!loading && !finished && activeRoom.id === 'coding' && codingProblem && (
              <SimpleCodeRunner
                problem={codingProblem}
                submitLabel="Unlock Coding Door →"
                onSubmitSolution={(passed) => {
                  setScore(passed);
                  completeRoom();
                }}
              />
            )}

            {!loading &&
              !error &&
              question &&
              !finished &&
              activeRoom.id !== 'coding' && (
                <div className="escape-question-content">
                  <h3>{question.question}</h3>

                  {activeRoom.id === 'hr' ? (
                    <>
                      <textarea
                        className="escape-hr-input"
                        placeholder="Write your interview answer here..."
                        value={hrResponse}
                        onChange={(e) => setHrResponse(e.target.value)}
                        disabled={checked}
                      />

                      {checked && (
                        <p className="escape-feedback">
                          Response saved for this practice question. Good job!
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="escape-options">
                        {question.options.map((option, index) => (
                          <button
                            key={index}
                            className={`escape-option ${
                              checked && option === question.answer
                                ? 'correct'
                                : checked && option === selectedAnswer
                                  ? 'wrong'
                                  : selectedAnswer === option
                                    ? 'selected'
                                    : ''
                            }`}
                            onClick={() => !checked && setSelectedAnswer(option)}
                            disabled={checked}
                          >
                            {String.fromCharCode(65 + index)}. {option}
                          </button>
                        ))}
                      </div>

                      {checked && (
                        <p className="escape-feedback">
                          {isCorrect
                            ? '✅ Correct answer! Door unlocked.'
                            : `❌ Incorrect. Correct answer: ${question.answer}`}
                        </p>
                      )}
                    </>
                  )}

                  <div className="escape-question-actions">
                    {!checked ? (
                      <button
                        className="escape-action-btn"
                        onClick={
                          activeRoom.id === 'hr'
                            ? () => hrResponse.trim() && setChecked(true)
                            : checkAnswer
                        }
                        disabled={
                          activeRoom.id === 'hr'
                            ? !hrResponse.trim()
                            : !selectedAnswer
                        }
                      >
                        {activeRoom.id === 'hr'
                          ? 'Save Response →'
                          : 'Unlock Door →'}
                      </button>
                    ) : (
                      <button
                        className="escape-action-btn"
                        onClick={nextQuestion}
                      >
                        {questionIndex + 1 === activeRoom.total
                          ? 'Complete Room →'
                          : 'Next Question →'}
                      </button>
                    )}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}
    </section>
  );
}

function EscapeRoom() {
  const [searchParams, setSearchParams] = useSearchParams();
  const roomParam = searchParams.get('room');

  return (
    <EscapeRoomContent
      key={roomParam || 'lobby'}
      initialRoomId={roomParam}
      onClearRoomParam={() => {
        if (roomParam) setSearchParams({});
      }}
    />
  );
}

export default EscapeRoom;

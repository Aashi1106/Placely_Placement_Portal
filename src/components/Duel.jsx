import { useEffect, useRef, useState } from 'react';
import { auth, database } from '../firebase';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { ref, push, set, get, update, onValue } from 'firebase/database';
import { useAuth } from '../context/AuthContext';
import { COMPANIES, getCompanyById } from '../data/companiesData';
import SimpleCodeRunner from './SimpleCodeRunner';
import './Duel.css';

const duelModes = [
  {
    icon: '💻',
    title: 'Coding Duel',
    description: 'Write real code & pass test cases faster than your rival.',
    duration: '120 Seconds',
    reward: '+200 XP',
    color: 'purple'
  },
  {
    icon: '🧠',
    title: 'Aptitude Face-off',
    description: 'Test your speed and accuracy against your opponent.',
    duration: '60 Seconds',
    reward: '+200 XP',
    color: 'orange'
  },
  {
    icon: '📚',
    title: 'Core Subject Clash',
    description: 'Battle with DBMS, OOPS, OS and placement questions.',
    duration: '60 Seconds',
    reward: '+200 XP',
    color: 'blue'
  }
];

const modeQuestions = {
  'Aptitude Face-off': [
    {
      question: 'If a train runs at 72 km/hr, how many meters does it travel in 10 seconds?',
      options: ['150 m', '200 m', '250 m', '180 m'],
      answer: '200 m',
      explanation: '72 km/hr = 20 m/s. Distance in 10s = 200 m.'
    },
    {
      question: 'What is 25% of 480?',
      options: ['100', '120', '140', '160'],
      answer: '120',
      explanation: '25% is 1/4th, and 480 / 4 = 120.'
    }
  ],
  'Core Subject Clash': [
    {
      question: 'Which SQL keyword is used to sort the result-set?',
      options: ['SORT BY', 'ORDER BY', 'GROUP BY', 'ALIGN BY'],
      answer: 'ORDER BY',
      explanation: 'ORDER BY sorts query results in ascending (ASC) or descending (DESC) order.'
    },
    {
      question: 'Which OS scheduling algorithm can cause starvation of long processes?',
      options: ['Round Robin', 'FCFS', 'Shortest Job First (SJF)', 'FIFO'],
      answer: 'Shortest Job First (SJF)',
      explanation: 'Continuous arrival of shorter jobs can starve longer jobs in SJF.'
    }
  ]
};

function buildMcqDuelQuestions(companyId, mode) {
  const company = getCompanyById(companyId);
  const extra = modeQuestions[mode] || [];
  const combined =
    mode === 'Aptitude Face-off'
      ? [...company.aptitudeQuestions, ...extra]
      : [...company.bossQuestions, ...extra];

  return combined.map((item) => ({
    question: item.question,
    options: [...item.options].sort(() => Math.random() - 0.5),
    answer: item.answer,
    explanation: item.explanation
  }));
}

function addDuelXP(reward) {
  const prev = Number(localStorage.getItem('placely_duel_xp')) || 0;
  localStorage.setItem('placely_duel_xp', String(prev + reward));
}

function Duel() {
  const { user, isLoggedIn } = useAuth();
  const preferredCompany = getCompanyById(user?.targetCompany);

  const [uid, setUid] = useState('');
  const [playerId] = useState(() => {
    const existing = sessionStorage.getItem('placely_duel_player_id');
    if (existing) return existing;
    const created = `p_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    sessionStorage.setItem('placely_duel_player_id', created);
    return created;
  });
  const [loading, setLoading] = useState(true);

  const [selectedMode, setSelectedMode] = useState('Coding Duel');
  const [selectedCompany, setSelectedCompany] = useState(
    user?.targetCompany || 'tcs'
  );
  const [showRoomPanel, setShowRoomPanel] = useState(false);

  const [roomInput, setRoomInput] = useState('');
  const [activeRoomId, setActiveRoomId] = useState('');
  const [roomData, setRoomData] = useState(null);

  // quiz / battle
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [checked, setChecked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const xpSavedRef = useRef(false);

  // practice against bot
  const [botMode, setBotMode] = useState(false);
  const [botQuestions, setBotQuestions] = useState([]);
  const [botCodingProblem, setBotCodingProblem] = useState(null);
  const [myBotScore, setMyBotScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [botFinished, setBotFinished] = useState(false);

  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const playerDisplayName = isLoggedIn ? user.name : 'Guest Student';

  // sign in anonymously so the player can use the database
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUid(firebaseUser.uid);
        setLoading(false);
      } else {
        try {
          await signInAnonymously(auth);
        } catch (error) {
          console.error(error);
          setMessage('Connection error: ' + error.message);
          setLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Listen for live room updates
  useEffect(() => {
    if (!activeRoomId) return;

    const roomRef = ref(database, `duelRooms/${activeRoomId}`);

    const unsubscribe = onValue(
      roomRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setRoomData(snapshot.val());
        } else {
          setRoomData(null);
          setMessage('Room no longer exists.');
        }
      },
      (error) => {
        console.error(error);
        setMessage('Room listener error: ' + error.message);
      }
    );

    return () => unsubscribe();
  }, [activeRoomId]);

  const isBotDone = botMode && (botFinished || timeLeft === 0);
  const isBattleActive =
    (roomData?.status === 'active' && !roomData?.players?.[playerId]?.finished) ||
    (botMode && !isBotDone);

  // Countdown timer during active battle
  useEffect(() => {
    if (!isBattleActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (
            activeRoomId &&
            roomData?.status === 'active' &&
            !roomData?.players?.[playerId]?.finished
          ) {
            update(ref(database, `duelRooms/${activeRoomId}/players/${playerId}`), {
              finished: true,
              finishedAt: Date.now()
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isBattleActive, activeRoomId, roomData, playerId]);

  const resetQuizState = (modeName = selectedMode) => {
    setCurrentIndex(0);
    setSelectedOption('');
    setChecked(false);
    setTimeLeft(modeName === 'Coding Duel' ? 120 : 60);
    xpSavedRef.current = false;
  };

  const createRoom = async () => {
    if (!uid) {
      setMessage('Authentication is loading. Please wait.');
      return;
    }

    const companyInfo = getCompanyById(selectedCompany);
    const isCoding = selectedMode === 'Coding Duel';
    const codingProblem = companyInfo.codingProblems[0];
    const questions = isCoding ? [] : buildMcqDuelQuestions(selectedCompany, selectedMode);

    try {
      setBusy(true);
      setMessage('');
      setBotMode(false);
      resetQuizState(selectedMode);

      const roomRef = push(ref(database, 'duelRooms'));

      await set(roomRef, {
        roomId: roomRef.key,
        mode: selectedMode,
        company: companyInfo.name,
        companyId: companyInfo.id,
        status: 'waiting',
        createdAt: Date.now(),
        codingProblem: isCoding ? codingProblem : null,
        questions,
        players: {
          [playerId]: {
            uid: playerId,
            name: playerDisplayName,
            role: 'host',
            score: 0,
            progress: 0,
            finished: false,
            joinedAt: Date.now()
          }
        }
      });

      setActiveRoomId(roomRef.key);
      setRoomInput(roomRef.key);
      setMessage('Room created! Share this Room ID with your friend.');
    } catch (error) {
      console.error(error);
      setMessage('Create Room Error: ' + error.message);
    } finally {
      setBusy(false);
    }
  };

  // joining as the second player also starts the duel
  const joinRoom = async () => {
    if (!uid) {
      setMessage('Authentication is loading.');
      return;
    }

    const code = roomInput.trim();
    if (!code) {
      setMessage('Please enter Room ID.');
      return;
    }

    try {
      setBusy(true);
      setBotMode(false);
      setMessage('Joining room...');

      const roomRef = ref(database, `duelRooms/${code}`);
      const snapshot = await get(roomRef);

      if (!snapshot.exists()) {
        setMessage('Room does not exist. Check Room ID.');
        return;
      }

      const room = snapshot.val();
      const players = room.players || {};
      const playerIds = Object.keys(players);

      if (players[playerId]) {
        setActiveRoomId(code);
        setMessage('Rejoined room!');
        return;
      }

      if (playerIds.length >= 2) {
        setMessage('Room is full. Create a new room.');
        return;
      }

      resetQuizState(room.mode);

      const updates = {
        [`duelRooms/${code}/players/${playerId}`]: {
          uid: playerId,
          name: playerDisplayName,
          role: 'opponent',
          score: 0,
          progress: 0,
          finished: false,
          joinedAt: Date.now()
        },
        [`duelRooms/${code}/status`]: 'active',
        [`duelRooms/${code}/startedAt`]: Date.now()
      };

      await update(ref(database), updates);

      setActiveRoomId(code);
      setMessage('Joined! Duel battle started!');
    } catch (error) {
      console.error('JOIN ERROR:', error);
      setMessage('Error: ' + error.message);
    } finally {
      setBusy(false);
    }
  };

  const startExistingRoom = async () => {
    if (!activeRoomId) return;
    resetQuizState(roomData?.mode || selectedMode);
    await update(ref(database, `duelRooms/${activeRoomId}`), {
      status: 'active',
      startedAt: Date.now()
    });
  };

  const startBotBattle = (mode = selectedMode) => {
    const companyInfo = getCompanyById(selectedCompany);

    setActiveRoomId('');
    setRoomData(null);
    setMyBotScore(0);
    setBotScore(0);
    setBotFinished(false);
    setBotMode(true);
    resetQuizState(mode);

    if (mode === 'Coding Duel') {
      setBotCodingProblem(companyInfo.codingProblems[0]);
      setBotQuestions([]);
    } else {
      setBotCodingProblem(null);
      setBotQuestions(buildMcqDuelQuestions(selectedCompany, mode));
    }
  };

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(activeRoomId);
      setMessage('Room ID copied! Send it to your friend to start.');
    } catch {
      setMessage('Could not copy. Please copy the Room ID manually.');
    }
  };

  const activeMode = botMode ? selectedMode : roomData?.mode || selectedMode;
  const isCodingDuel = activeMode === 'Coding Duel';

  const activeCodingProblem = botMode
    ? botCodingProblem
    : roomData?.codingProblem || getCompanyById(selectedCompany).codingProblems[0];

  const activeQuestions = botMode
    ? botQuestions
    : roomData?.questions || buildMcqDuelQuestions(selectedCompany, selectedMode);

  const currentQuestion = activeQuestions[currentIndex];
  const playersList = Object.values(roomData?.players || {});
  const myPlayer = roomData?.players?.[playerId];
  const opponentPlayer = playersList.find((p) => p.uid !== playerId);

  const maxScore = isCodingDuel
    ? activeCodingProblem?.testCases?.length || 3
    : activeQuestions.length;

  const handleCodingSubmit = async (passed, total) => {
    if (botMode) {
      setMyBotScore(passed);
      // bot passes either all test cases or one less
      const rivalPassed = Math.min(total, Math.random() < 0.5 ? total : total - 1);
      setBotScore(rivalPassed);
      setBotFinished(true);

      if (!xpSavedRef.current) {
        addDuelXP(passed >= rivalPassed ? 200 : 100);
        xpSavedRef.current = true;
      }
      return;
    }

    if (activeRoomId) {
      await update(ref(database, `duelRooms/${activeRoomId}/players/${playerId}`), {
        score: passed,
        progress: total,
        finished: true,
        finishedAt: Date.now()
      });
    }
  };

  const handleSubmitAnswer = async () => {
    if (!selectedOption || checked || !currentQuestion) return;

    const isCorrect = selectedOption === currentQuestion.answer;
    setChecked(true);

    if (botMode) {
      if (isCorrect) setMyBotScore((prev) => prev + 1);
      if (Math.random() < 0.65) setBotScore((prev) => prev + 1);
      return;
    }

    if (activeRoomId && myPlayer) {
      const updatedScore = isCorrect ? (myPlayer.score || 0) + 1 : myPlayer.score || 0;
      await update(ref(database, `duelRooms/${activeRoomId}/players/${playerId}`), {
        score: updatedScore,
        progress: currentIndex + 1
      });
    }
  };

  const handleNextQuestion = async () => {
    const isLast = currentIndex + 1 >= activeQuestions.length;

    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption('');
      setChecked(false);
      return;
    }

    if (botMode) {
      setBotFinished(true);
      if (!xpSavedRef.current) {
        addDuelXP(myBotScore >= botScore ? 150 : 75);
        xpSavedRef.current = true;
      }
      return;
    }

    if (activeRoomId) {
      await update(ref(database, `duelRooms/${activeRoomId}/players/${playerId}`), {
        finished: true,
        progress: activeQuestions.length,
        finishedAt: Date.now()
      });
    }
  };

  // give XP once both players have finished
  useEffect(() => {
    if (
      !botMode &&
      roomData?.status === 'active' &&
      myPlayer?.finished &&
      opponentPlayer?.finished &&
      !xpSavedRef.current
    ) {
      const myScore = myPlayer.score || 0;
      const oppScore = opponentPlayer.score || 0;
      addDuelXP(myScore >= oppScore ? 200 : 100);
      xpSavedRef.current = true;
    }
  }, [botMode, roomData, myPlayer, opponentPlayer]);

  const leaveArena = () => {
    setActiveRoomId('');
    setRoomData(null);
    setBotMode(false);
    setBotFinished(false);
    setMessage('');
    resetQuizState(selectedMode);
  };

  const yourScore = botMode ? myBotScore : myPlayer?.score || 0;
  const rivalScore = botMode ? botScore : opponentPlayer?.score || 0;

  let resultTitle = '🥈 Good Fight! Rival Took This Round';
  if (yourScore > rivalScore) {
    resultTitle = '🏆 Victory! You Won the Duel!';
  } else if (yourScore === rivalScore) {
    resultTitle = '🤝 Match Tied!';
  }

  if (loading) {
    return <div className="duel-section">Connecting to Duel Arena...</div>;
  }

  const showBattleView =
    (activeRoomId && (roomData?.status === 'active' || roomData?.status === 'ready')) ||
    botMode;

  return (
    <section className="duel-section" id="duels">
      <div className="duel-heading">
        <span>⚔️ COMPETE. CONQUER. REPEAT.</span>
        <h2>
          Peer <span>Duel Arena</span>
        </h2>
        <p>
          {isLoggedIn
            ? `Welcome ${user.name}! Battle on ${preferredCompany.name} coding or aptitude tracks!`
            : 'Challenge friends in real time or battle an AI rival with real coding & aptitude rounds!'}
        </p>
      </div>

      {showBattleView ? (
        <div className="duel-battle-box">
          {!botMode && roomData?.status === 'ready' && (
            <div className="duel-room-details">
              <h3>🎉 Opponent Joined! Both Players Ready!</h3>
              <p>
                Mode: <strong>{roomData.mode}</strong> · Company:{' '}
                <strong>{roomData.company}</strong>
              </p>
              <button className="duel-primary" onClick={startExistingRoom}>
                ⚔️ Start Duel Battle Now →
              </button>
            </div>
          )}

          {(botMode || roomData?.status === 'active') && (
            <>
              <div className="duel-scoreboard">
                <div className="score-player me">
                  <span className="score-role">YOU</span>
                  <h4>{playerDisplayName}</h4>
                  <p>
                    Score: {yourScore} / {maxScore}
                  </p>
                </div>

                <div className="score-timer">
                  <span>⏱ {timeLeft}s</span>
                  <small>
                    {botMode ? getCompanyById(selectedCompany).name : roomData?.company}
                  </small>
                </div>

                <div className="score-player opp">
                  <span className="score-role">RIVAL</span>
                  <h4>
                    {botMode ? 'Placely Bot' : opponentPlayer?.name || 'Opponent'}
                  </h4>
                  <p>
                    Score: {rivalScore} / {maxScore}
                  </p>
                </div>
              </div>

              {isBotDone || (!botMode && myPlayer?.finished) ? (
                <div className="duel-result-card">
                  {!botMode && !opponentPlayer?.finished ? (
                    <>
                      <h3>
                        ⏳ You Finished! Score: {myPlayer.score}/{maxScore}
                      </h3>
                      <p>
                        Waiting for {opponentPlayer?.name || 'your opponent'} to finish...
                      </p>
                    </>
                  ) : (
                    <>
                      <h2>{resultTitle}</h2>
                      <p className="duel-final-scores">
                        Your Score: <strong>{yourScore}/{maxScore}</strong> · Rival Score:{' '}
                        <strong>{rivalScore}/{maxScore}</strong>
                      </p>
                      <p style={{ color: 'var(--secondary)', fontWeight: 600 }}>
                        ⚡ XP Added to your Dashboard!
                      </p>
                    </>
                  )}

                  <div
                    className="duel-actions"
                    style={{ justifyContent: 'center', marginTop: '20px' }}
                  >
                    {botMode && (
                      <button className="duel-primary" onClick={() => startBotBattle()}>
                        Play Again →
                      </button>
                    )}
                    <button className="duel-secondary" onClick={leaveArena}>
                      Back to Duel Lobby
                    </button>
                  </div>
                </div>
              ) : isCodingDuel && activeCodingProblem ? (
                <SimpleCodeRunner
                  problem={activeCodingProblem}
                  submitLabel="Submit Code & Finish Duel →"
                  onSubmitSolution={handleCodingSubmit}
                />
              ) : (
                currentQuestion && (
                  <div className="duel-question-card">
                    <div className="duel-q-meta">
                      <span>
                        Question {currentIndex + 1} of {activeQuestions.length}
                      </span>
                      <span>{activeMode}</span>
                    </div>

                    <h3>{currentQuestion.question}</h3>

                    <div className="duel-options-grid">
                      {currentQuestion.options.map((option, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={checked}
                          onClick={() => !checked && setSelectedOption(option)}
                          className={`duel-option-btn ${
                            selectedOption === option ? 'selected' : ''
                          } ${
                            checked && option === currentQuestion.answer ? 'correct' : ''
                          } ${
                            checked &&
                            selectedOption === option &&
                            option !== currentQuestion.answer
                              ? 'wrong'
                              : ''
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {checked && (
                      <div className="duel-answer-feedback">
                        <p>
                          {selectedOption === currentQuestion.answer
                            ? '✅ Correct! +1 Point'
                            : `❌ Correct answer: ${currentQuestion.answer}`}
                        </p>
                        {currentQuestion.explanation && (
                          <small>💡 {currentQuestion.explanation}</small>
                        )}
                      </div>
                    )}

                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                      {!checked ? (
                        <button
                          className="duel-primary"
                          onClick={handleSubmitAnswer}
                          disabled={!selectedOption}
                        >
                          Submit Answer →
                        </button>
                      ) : (
                        <button className="duel-primary" onClick={handleNextQuestion}>
                          {currentIndex + 1 === activeQuestions.length
                            ? 'Finish Duel →'
                            : 'Next Question →'}
                        </button>
                      )}
                    </div>
                  </div>
                )
              )}
            </>
          )}
        </div>
      ) : (
        <>
          <div className="duel-banner">
            <div>
              <span className="duel-tag">READY FOR BATTLE?</span>
              <h3>Who&apos;s Your Next Rival?</h3>
              <p>
                Compete in live Coding Duels (with test cases!) or Aptitude &amp; Core CS face-offs.
              </p>

              <div className="duel-actions">
                <button
                  className="duel-primary"
                  onClick={() => setShowRoomPanel(true)}
                >
                  ⚔️ Create / Join Room
                </button>

                <button className="duel-secondary" onClick={() => startBotBattle('Coding Duel')}>
                  🤖 Quick Coding Duel vs AI
                </button>
              </div>
            </div>

            <div className="duel-versus">
              <div className="duel-player">🧑‍🚀</div>
              <strong>VS</strong>
              <div className="duel-player rival">👾</div>
            </div>
          </div>

          <div className="duel-mode-heading">
            <h3>Choose Your Battle</h3>
            <span>3 Battle Modes</span>
          </div>

          <div className="duel-grid">
            {duelModes.map((mode) => (
              <div className={`duel-card ${mode.color}`} key={mode.title}>
                <div className="duel-card-icon">{mode.icon}</div>

                <h3>{mode.title}</h3>
                <p>{mode.description}</p>

                <div className="duel-info">
                  <span>⏱ {mode.duration}</span>
                  <span>🏆 {mode.reward}</span>
                </div>

                <button
                  className="duel-start"
                  onClick={() => {
                    setSelectedMode(mode.title);
                    setShowRoomPanel(true);
                    setMessage('');
                  }}
                >
                  Start Duel →
                </button>
              </div>
            ))}
          </div>

          {showRoomPanel && (
            <div className="duel-room-panel">
              <h2>⚔️ Multiplayer Room</h2>

              <p>
                Selected Mode: <strong>{selectedMode}</strong>
              </p>

              <div style={{ margin: '12px 0 18px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    color: 'var(--muted)',
                    marginBottom: '6px'
                  }}
                >
                  Company Track:
                </label>
                <select
                  value={selectedCompany}
                  onChange={(e) => setSelectedCompany(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid var(--border)',
                    background: '#0d0c20',
                    color: 'white',
                    width: '100%',
                    maxWidth: '280px'
                  }}
                >
                  {COMPANIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.icon} {c.name} ({c.difficulty})
                    </option>
                  ))}
                </select>
              </div>

              <div
                className="duel-actions"
                style={{ justifyContent: 'center', marginBottom: '20px' }}
              >
                <button
                  className="duel-primary"
                  onClick={createRoom}
                  disabled={busy}
                >
                  {busy ? 'Please wait...' : '+ Create Friend Room'}
                </button>

                <button className="duel-secondary" onClick={() => startBotBattle()}>
                  🤖 Practice vs AI Rival
                </button>
              </div>

              <div className="duel-join-box">
                <input
                  type="text"
                  placeholder="Enter Friend's Room ID"
                  value={roomInput}
                  onChange={(e) => setRoomInput(e.target.value)}
                />

                <button
                  className="duel-secondary"
                  onClick={joinRoom}
                  disabled={busy}
                >
                  {busy ? 'Joining...' : 'Join & Start'}
                </button>
              </div>

              {message && <p className="duel-message">{message}</p>}

              {activeRoomId && (
                <div className="duel-room-details">
                  <h3>Your Room Created!</h3>

                  <p>Share this Room ID with your friend:</p>
                  <strong>{activeRoomId}</strong>

                  <button onClick={copyRoomId}>Copy Room ID</button>

                  <p>
                    Mode: {roomData?.mode || selectedMode} · Company:{' '}
                    {roomData?.company || getCompanyById(selectedCompany).name}
                  </p>

                  <p>
                    Players: {Object.keys(roomData?.players || {}).length} / 2
                  </p>

                  <h3>⏳ Waiting for opponent to join...</h3>
                  <p style={{ fontSize: '12px' }}>
                    Tip: Open a second tab on this page, click Join &amp; Start with the same Room ID to test live!
                  </p>
                </div>
              )}

              <button
                className="duel-secondary"
                onClick={() => setShowRoomPanel(false)}
              >
                Close
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Duel;

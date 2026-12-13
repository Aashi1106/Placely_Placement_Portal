import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  COMPANIES,
  EXTRA_APTITUDE_POOL,
  EXTRA_TECH_POOL,
  pickFreshQuestions,
  pickNextCodingProblem
} from '../data/companiesData';
import SimpleCodeRunner from '../components/SimpleCodeRunner';
import './CompanyChallenge.css';

const ROUND_LABELS = [
  '1. Aptitude',
  '2. Coding',
  '3. Technical CS',
  '4. HR Interview'
];

// used on first load and again on retry
const getAptQuestions = (company) =>
  pickFreshQuestions(
    [...company.aptitudeQuestions, ...EXTRA_APTITUDE_POOL],
    2,
    `placely_seen_apt_${company.id}`
  );

const getCodingProblem = (company) =>
  pickNextCodingProblem(company.codingProblems, `placely_code_idx_${company.id}`);

const getTechQuestions = (company) =>
  pickFreshQuestions(
    [...company.bossQuestions, ...EXTRA_TECH_POOL],
    3,
    `placely_seen_tech_${company.id}`
  );

const getHrPrompt = (company) => {
  const list = company.escapeHrQuestions;
  return list[Math.floor(Math.random() * list.length)];
};

function PlacementDrive({ selectedCompany }) {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  // Round 1 = Aptitude, Round 2 = Coding, Round 3 = Technical CS, Round 4 = HR, Round 5 = Result
  const [round, setRound] = useState(1);

  const [aptQuestions, setAptQuestions] = useState(() => getAptQuestions(selectedCompany));
  const [codingProblem, setCodingProblem] = useState(() => getCodingProblem(selectedCompany));
  const [techQuestions, setTechQuestions] = useState(() => getTechQuestions(selectedCompany));
  const [hrPrompt, setHrPrompt] = useState(() => getHrPrompt(selectedCompany));

  const [qIndex, setQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [checked, setChecked] = useState(false);

  // scores of each round
  const [aptScore, setAptScore] = useState(0);
  const [codingPassed, setCodingPassed] = useState(0);
  const [codingTotal, setCodingTotal] = useState(3);
  const [techScore, setTechScore] = useState(0);
  const [hrAnswer, setHrAnswer] = useState('');
  const [hrSaved, setHrSaved] = useState(false);

  const activeMcqs = round === 1 ? aptQuestions : techQuestions;
  const currentMcq = activeMcqs[qIndex];

  const handleCheckMcq = () => {
    if (!selectedAnswer || checked) return;

    if (selectedAnswer === currentMcq.answer) {
      if (round === 1) setAptScore((prev) => prev + 1);
      if (round === 3) setTechScore((prev) => prev + 1);
    }
    setChecked(true);
  };

  const handleNextMcq = () => {
    setSelectedAnswer('');
    setChecked(false);

    if (qIndex + 1 < activeMcqs.length) {
      setQIndex((prev) => prev + 1);
    } else {
      setQIndex(0);
      setRound((prev) => prev + 1);
    }
  };

  const handleFinishCodingRound = (passed, total) => {
    setCodingPassed(passed);
    setCodingTotal(total);
    setQIndex(0);
    setSelectedAnswer('');
    setChecked(false);
    setRound(3);
  };

  const handleFinishHrRound = () => {
    // coding: 2 points if all tests pass, 1 if some pass. HR: 1 point
    let codingPoints = 0;
    if (codingPassed === codingTotal) {
      codingPoints = 2;
    } else if (codingPassed > 0) {
      codingPoints = 1;
    }

    const totalPoints = aptScore + codingPoints + techScore + 1;
    const maxPoints = aptQuestions.length + 2 + techQuestions.length + 1;
    const earnedXP = Math.round((totalPoints / maxPoints) * selectedCompany.reward);

    const prevBossXP = Number(localStorage.getItem('placely_boss_xp')) || 0;
    localStorage.setItem('placely_boss_xp', String(prevBossXP + earnedXP));

    // the Dashboard uses this for readiness %
    try {
      const doneCompanies = JSON.parse(
        localStorage.getItem('placely_completed_companies') || '[]'
      );
      if (!doneCompanies.includes(selectedCompany.id)) {
        localStorage.setItem(
          'placely_completed_companies',
          JSON.stringify([...doneCompanies, selectedCompany.id])
        );
      }
    } catch {
      // ignore broken saved data
    }

    setRound(5);
  };

  const resetDrive = () => {
    setRound(1);
    setAptQuestions(getAptQuestions(selectedCompany));
    setCodingProblem(getCodingProblem(selectedCompany));
    setTechQuestions(getTechQuestions(selectedCompany));
    setHrPrompt(getHrPrompt(selectedCompany));
    setQIndex(0);
    setSelectedAnswer('');
    setChecked(false);
    setAptScore(0);
    setCodingPassed(0);
    setTechScore(0);
    setHrAnswer('');
    setHrSaved(false);
  };

  return (
    <section className="company-challenge">
      <div className="challenge-container">
        <span className="challenge-label">⚔️ 4-ROUND PLACEMENT SIMULATION</span>

        <h1>
          {selectedCompany.icon} {selectedCompany.name}{' '}
          <span>{selectedCompany.title}</span>
        </h1>

        <div className="round-stepper">
          {ROUND_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const statusClass =
              round > stepNum ? 'done' : round === stepNum ? 'active' : '';
            return (
              <div key={label} className={`round-step ${statusClass}`}>
                {round > stepNum ? '✓ ' : ''}
                {label}
              </div>
            );
          })}
        </div>

        {/* rounds 1 and 3 are both MCQ rounds */}
        {(round === 1 || round === 3) && currentMcq && (
          <div className="question-card">
            <div className="question-number">
              {round === 1 ? 'ROUND 1 · APTITUDE & LOGIC' : 'ROUND 3 · TECHNICAL CS & DSA'} · Q
              {qIndex + 1}/{activeMcqs.length}
            </div>

            <h2>{currentMcq.question}</h2>

            <div className="answer-options">
              {currentMcq.options.map((option, index) => (
                <button
                  key={index}
                  className={`answer-option ${
                    selectedAnswer === option ? 'selected' : ''
                  } ${checked && option === currentMcq.answer ? 'correct' : ''} ${
                    checked &&
                    selectedAnswer === option &&
                    option !== currentMcq.answer
                      ? 'wrong'
                      : ''
                  }`}
                  onClick={() => !checked && setSelectedAnswer(option)}
                  disabled={checked}
                >
                  {option}
                </button>
              ))}
            </div>

            {checked && (
              <div>
                <p
                  className={
                    selectedAnswer === currentMcq.answer ? 'correct-text' : 'wrong-text'
                  }
                >
                  {selectedAnswer === currentMcq.answer
                    ? 'Correct Answer! 🎉'
                    : `Incorrect! Correct answer: ${currentMcq.answer}`}
                </p>
                {currentMcq.explanation && (
                  <p className="round-explanation">💡 {currentMcq.explanation}</p>
                )}
              </div>
            )}

            {!checked ? (
              <button
                className="start-challenge-btn"
                onClick={handleCheckMcq}
                disabled={!selectedAnswer}
              >
                Submit Answer →
              </button>
            ) : (
              <button className="start-challenge-btn" onClick={handleNextMcq}>
                {qIndex + 1 === activeMcqs.length
                  ? `Proceed to Round ${round + 1} →`
                  : 'Next Question →'}
              </button>
            )}
          </div>
        )}

        {round === 2 && codingProblem && (
          <div className="question-card">
            <div className="question-number">
              ROUND 2 · REAL CODING CHALLENGE ({selectedCompany.name})
            </div>

            <SimpleCodeRunner
              problem={codingProblem}
              submitLabel="Submit Code & Go to Technical Round →"
              onSubmitSolution={handleFinishCodingRound}
            />
          </div>
        )}

        {round === 4 && (
          <div className="question-card">
            <div className="question-number">
              ROUND 4 · {selectedCompany.name.toUpperCase()} HR INTERVIEW
            </div>

            <h2>{hrPrompt}</h2>

            <textarea
              className="hr-round-textarea"
              placeholder="Write a clear, confident 3-4 line answer (Mention your projects, strengths, or STAR example)..."
              value={hrAnswer}
              onChange={(e) => setHrAnswer(e.target.value)}
              disabled={hrSaved}
              rows={5}
            />

            {hrSaved && (
              <div className="hr-tip-box">
                ✅ <strong>Response Recorded!</strong> Tip for {selectedCompany.name}: Keep your answer structured (Intro → Project/Skill → Why {selectedCompany.name}).
              </div>
            )}

            {!hrSaved ? (
              <button
                className="start-challenge-btn"
                onClick={() => hrAnswer.trim() && setHrSaved(true)}
                disabled={!hrAnswer.trim()}
              >
                Save HR Response →
              </button>
            ) : (
              <button className="start-challenge-btn" onClick={handleFinishHrRound}>
                Finish Placement Drive &amp; View Scorecard →
              </button>
            )}
          </div>
        )}

        {round === 5 && (
          <div className="question-card" style={{ textAlign: 'center' }}>
            <h2>🎉 {selectedCompany.name} Placement Drive Completed!</h2>

            <div className="final-scorecard-grid">
              <div className="final-round-box">
                <span>🧠 Aptitude</span>
                <strong>
                  {aptScore}/{aptQuestions.length}
                </strong>
              </div>
              <div className="final-round-box">
                <span>💻 Coding</span>
                <strong>
                  {codingPassed}/{codingTotal} Tests
                </strong>
              </div>
              <div className="final-round-box">
                <span>📚 Technical</span>
                <strong>
                  {techScore}/{techQuestions.length}
                </strong>
              </div>
              <div className="final-round-box">
                <span>🎤 HR Round</span>
                <strong>Completed ✓</strong>
              </div>
            </div>

            <p style={{ color: 'var(--secondary)', fontWeight: 700, marginBottom: '20px' }}>
              ⚡ XP Earned &amp; Saved to Your Dashboard!
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="start-challenge-btn" style={{ margin: 0 }} onClick={resetDrive}>
                Retry Placement Drive
              </button>

              <button
                className="start-challenge-btn"
                style={{ margin: 0, background: '#26234d', color: 'white' }}
                onClick={() => navigate(isLoggedIn ? '/dashboard' : '/boss-battle')}
              >
                {isLoggedIn ? 'Back to Dashboard →' : 'All Companies →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function CompanyChallenge() {
  const { company } = useParams();
  const navigate = useNavigate();

  const selectedCompany = COMPANIES.find(
    (c) => c.id === company?.toLowerCase()
  );

  if (!selectedCompany) {
    return (
      <section className="company-challenge">
        <div className="challenge-container">
          <h2>Company challenge not found!</h2>
          <button
            className="start-challenge-btn"
            onClick={() => navigate('/boss-battle')}
          >
            Back to Boss Battle
          </button>
        </div>
      </section>
    );
  }

  return <PlacementDrive key={selectedCompany.id} selectedCompany={selectedCompany} />;
}

export default CompanyChallenge;

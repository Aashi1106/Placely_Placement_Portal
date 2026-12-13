import { useState } from 'react';
import './SimpleCodeRunner.css';

// Coding question with an editor. Runs the user's solve() function against the test cases.
function SimpleCodeRunner({ problem, onPass, onSubmitSolution, submitLabel = 'Submit & Continue →' }) {
  const [code, setCode] = useState(problem.starterCode);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const runTests = () => {
    setError('');

    try {
      // new Function turns the typed code into real JavaScript and gives back solve()
      const getSolve = new Function(`
        "use strict";
        ${code}
        if (typeof solve !== 'function') {
          throw new Error('Please keep the function named "solve".');
        }
        return solve;
      `);

      const solve = getSolve();

      const testResults = problem.testCases.map((testCase, index) => {
        // pass copies of arrays/objects so the test data doesn't get changed
        const args = testCase.args.map((arg) =>
          typeof arg === 'object' ? JSON.parse(JSON.stringify(arg)) : arg
        );

        const actual = solve(...args);
        const passed = JSON.stringify(actual) === JSON.stringify(testCase.expected);

        return {
          id: index + 1,
          label: testCase.label,
          expected: JSON.stringify(testCase.expected),
          actual: actual === undefined ? 'undefined' : JSON.stringify(actual),
          passed
        };
      });

      setResults(testResults);

      const totalPassed = testResults.filter((result) => result.passed).length;
      if (totalPassed === testResults.length && onPass) {
        onPass(totalPassed, testResults.length);
      }
    } catch (err) {
      setResults([]);
      setError(err.message || 'Syntax or runtime error in your code.');
    }
  };

  const resetCode = () => {
    setCode(problem.starterCode);
    setResults([]);
    setError('');
  };

  const passedCount = results.filter((result) => result.passed).length;
  const allPassed = results.length > 0 && passedCount === results.length;

  return (
    <div className="simple-runner">
      <div className="runner-problem-header">
        <div>
          <span className="runner-topic-tag">💻 {problem.topic}</span>
          <h3>{problem.title}</h3>
        </div>
        <span className="runner-diff-tag">{problem.difficulty}</span>
      </div>

      <p className="runner-desc">{problem.description}</p>

      <div className="runner-example">
        <strong>Example:</strong> <code>{problem.example}</code>
      </div>

      <div className="runner-editor-bar">
        <span>JavaScript Editor (write logic inside <code>solve(...)</code>)</span>
        <div className="runner-help-btns">
          <button type="button" onClick={() => setShowHint(!showHint)}>
            {showHint ? 'Hide Hint' : '💡 Hint'}
          </button>
          <button type="button" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? 'Hide Solution' : '👀 Solution'}
          </button>
          <button type="button" onClick={resetCode}>
            ↺ Reset
          </button>
        </div>
      </div>

      {showHint && (
        <div className="runner-hint-box">
          💡 <strong>Hint:</strong> {problem.hint}
        </div>
      )}

      {showSolution && (
        <div className="runner-solution-box">
          <strong>Reference Solution:</strong>
          <pre>{problem.solution}</pre>
          <button
            type="button"
            className="use-sol-btn"
            onClick={() => setCode(problem.solution)}
          >
            Copy to Editor
          </button>
        </div>
      )}

      <textarea
        className="runner-textarea"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={10}
      />

      {error && <div className="runner-error">❌ Error: {error}</div>}

      {results.length > 0 && (
        <div className="runner-results">
          <div className="runner-results-summary">
            {allPassed
              ? `🎉 All ${results.length}/${results.length} Test Cases Passed!`
              : `Passed ${passedCount}/${results.length} Test Cases`}
          </div>

          {results.map((result) => (
            <div
              key={result.id}
              className={`runner-case ${result.passed ? 'passed' : 'failed'}`}
            >
              <span>
                {result.passed ? '✅' : '❌'} Test {result.id}: {result.label}
              </span>
              <small>
                Expected: <code>{result.expected}</code> · Got: <code>{result.actual}</code>
              </small>
            </div>
          ))}
        </div>
      )}

      <div className="runner-actions">
        <button type="button" className="runner-run-btn" onClick={runTests}>
          ▶ Run Test Cases
        </button>

        {onSubmitSolution && (
          <button
            type="button"
            className="runner-submit-btn"
            onClick={() => onSubmitSolution(passedCount, problem.testCases.length)}
            disabled={results.length === 0}
          >
            {submitLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export default SimpleCodeRunner;

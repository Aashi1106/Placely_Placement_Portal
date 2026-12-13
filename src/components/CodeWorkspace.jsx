
import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import DOMPurify from 'dompurify';
import './CodeWorkspace.css';

const API_BASE = 'https://oj-api.gdst.dev/api/v1/problems';
const JUDGE_URL = 'https://ce.judge0.com';

const languageOptions = {
  java: {
    id: 62,
    name: 'Java',
    editorLanguage: 'java',
    starterCode: `public class Main {
    public static void main(String[] args) {

    }
}`
  },
  cpp: {
    id: 54,
    name: 'C++',
    editorLanguage: 'cpp',
    starterCode: `#include <iostream>
using namespace std;

int main() {

    return 0;
}`
  },
  python: {
    id: 71,
    name: 'Python',
    editorLanguage: 'python',
    starterCode: `def main():
    pass

if __name__ == "__main__":
    main()`
  }
};

function CodeWorkspace({ question, onBack }) {
  const [statement, setStatement] = useState('');
  const [statementLoading, setStatementLoading] = useState(true);
  const [statementError, setStatementError] = useState('');

  const [language, setLanguage] = useState('java');
  const [code, setCode] = useState(languageOptions.java.starterCode);
  const [customInput, setCustomInput] = useState('');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState('');

  useEffect(() => {
    const fetchStatement = async () => {
      if (!question?.source || !question?.id) {
        setStatementError('Problem information is unavailable.');
        setStatementLoading(false);
        return;
      }

      setStatementLoading(true);
      setStatementError('');
      setStatement('');

      try {
        const response = await fetch(
          `${API_BASE}/${question.source}/${question.id}`
        );

        if (!response.ok) {
          throw new Error('Could not fetch problem statement.');
        }

        const data = await response.json();
        const problemData = data.data || data;

        if (!problemData.content) {
          throw new Error('Problem description not found.');
        }

        setStatement(problemData.content);
      } catch (error) {
        console.error('Statement Error:', error);
        setStatementError(error.message);
      } finally {
        setStatementLoading(false);
      }
    };

    fetchStatement();
  }, [question]);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(languageOptions[newLanguage].starterCode);
    setOutput('');
    setRunError('');
  };

  const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

  const runCode = async () => {
    if (!code.trim()) {
      setRunError('Please write some code first.');
      return;
    }

    setRunning(true);
    setOutput('');
    setRunError('');

    try {
      const selectedLanguage = languageOptions[language];

      const response = await fetch(
        `${JUDGE_URL}/submissions?base64_encoded=false&wait=false`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            language_id: selectedLanguage.id,
            source_code: code,
            stdin: customInput
          })
        }
      );

      const submission = await response.json();

      if (!response.ok || !submission.token) {
        throw new Error(
          submission.message || 'Unable to submit code.'
        );
      }

      let result = null;

      // Judge0 takes a few seconds, so keep checking (status 1 and 2 = still running)
      for (let attempt = 0; attempt < 20; attempt++) {
        await delay(1500);

        const resultResponse = await fetch(
          `${JUDGE_URL}/submissions/${submission.token}?base64_encoded=false`
        );

        result = await resultResponse.json();

        if (!resultResponse.ok) {
          throw new Error('Unable to get execution result.');
        }

        if (result.status?.id > 2) {
          break;
        }
      }

      if (!result || result.status?.id <= 2) {
        setOutput('Execution is taking too long. Please try again.');
      } else if (result.status?.id === 3) {

        // save solved problems for the Code Explorer mission
        let completedProblems = [];

        try {
          const saved = JSON.parse(
            localStorage.getItem('placely_code_explorer_problems') || '[]'
          );

          if (Array.isArray(saved)) {
            completedProblems = saved;
          }
        } catch {
          // ignore broken saved data
        }

        const problemKey = `${question.source}-${question.id}`;

        // same problem is counted only once
        if (!completedProblems.includes(problemKey)) {
          completedProblems.push(problemKey);

          localStorage.setItem(
            'placely_code_explorer_problems',
            JSON.stringify(completedProblems)
          );
        }

        const progress = Math.min(completedProblems.length, 2);

        setOutput(
          `${result.stdout || 'Code executed successfully. No output.'}\n\n` +
          `Code Explorer Progress: ${progress}/2 problems executed`
        );

      } else {
        const errorMessage =
          result.compile_output ||
          result.stderr ||
          result.message ||
          result.status?.description ||
          'Execution failed.';

        setRunError(errorMessage);
      }

    } catch (error) {
      console.error('Run Code Error:', error);
      setRunError(error.message || 'Something went wrong.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="code-workspace">

      <button className="back-button" onClick={onBack}>
        ← Back to Problems
      </button>

      <div className="workspace-heading">
        <h2>{question?.title || 'Coding Challenge'}</h2>

        <div className="workspace-meta">
          <span className={`level-tag ${(question?.difficulty || '').toLowerCase()}`}>
            {question?.difficulty || 'Practice'}
          </span>

          <span>
            {question?.source?.toUpperCase()}
          </span>
        </div>

        <p>Write and execute your solution below.</p>

        {question?.link && (
          <a
            href={question.link}
            target="_blank"
            rel="noreferrer"
            className="original-problem-link"
          >
            View original problem ↗
          </a>
        )}
      </div>

      <section className="problem-description">
        <h2>Problem Description</h2>

        {statementLoading ? (
          <p className="statement-message">
            Loading problem statement...
          </p>
        ) : statementError ? (
          <p className="statement-error">
            {statementError}
          </p>
        ) : (
          <div
            className="statement-content"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(statement)
            }}
          />
        )}
      </section>

      <section className="editor-section">

        <div className="editor-header">
          <h2>Code Editor</h2>

          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
          >
            {Object.entries(languageOptions).map(([key, value]) => (
              <option key={key} value={key}>
                {value.name}
              </option>
            ))}
          </select>
        </div>

        <Editor
          height="420px"
          language={languageOptions[language].editorLanguage}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 15 },
            tabSize: 4
          }}
        />

        <div className="custom-input-section">
          <h3>Custom Input</h3>

          <textarea
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Enter your input here..."
            rows={5}
          />
        </div>

        <div className="run-section">
          <button
            className="run-button"
            onClick={runCode}
            disabled={running}
          >
            {running ? 'Running...' : '▶ Run Code'}
          </button>
        </div>

        <div className="output-section">
          <h3>Output</h3>

          {running ? (
            <p>Executing your code...</p>
          ) : runError ? (
            <pre className="error-output">{runError}</pre>
          ) : (
            <pre className="code-output">
              {output || 'Your output will appear here...'}
            </pre>
          )}
        </div>

      </section>

    </div>
  );
}

export default CodeWorkspace;

import { useEffect, useState } from 'react';
import { validateStudentName } from './student.js';

export default function App() {
  const [name, setName] = useState('');
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadStudents() {
    try {
      const response = await fetch('/api/students');
      if (!response.ok) throw new Error('Could not load students.');
      setStudents(await response.json());
    } catch {
      setError('Could not connect to the server. Is it running?');
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!validateStudentName(name)) {
      setError('Please enter a name with at least 2 characters.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!response.ok) throw new Error('Registration failed.');
      const newStudent = await response.json();
      setStudents((current) => [...current, newStudent]);
      setName('');
      setMessage(`${newStudent.name} was registered successfully!`);
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">A SMALL REACT PROJECT</p>
        <h1>Student Registration</h1>
        <p>One simple website. Three ways to test it.</p>
      </header>

      <section className="panel" aria-labelledby="register-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TRY THE WEBSITE</p>
            <h2 id="register-heading">Register a student</h2>
          </div>
          <span className="tag">Live demo</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="student-name">Student name</label>
          <div className="form-row">
            <input
              id="student-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Umar"
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Registering…' : 'Register'}
            </button>
          </div>
        </form>

        {message && <p className="message success" role="status">{message}</p>}
        {error && <p className="message error" role="alert">{error}</p>}
      </section>

      <section className="panel" aria-labelledby="students-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SERVER DATA</p>
            <h2 id="students-heading">Registered students</h2>
          </div>
          <span className="count">{students.length}</span>
        </div>
        {students.length === 0 ? (
          <p className="empty-state">No students yet. Register the first one above.</p>
        ) : (
          <ul className="student-list">
            {students.map((student) => (
              <li key={student.id}><span className="student-dot" />{student.name}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="testing-notes" aria-labelledby="testing-heading">
        <p className="eyebrow">WHAT YOU WILL TEST</p>
        <h2 id="testing-heading">Three levels of confidence</h2>
        <div className="test-grid">
          <article className="test-card">
            <span className="number">01</span>
            <h3>Unit test</h3>
            <p>Does the name-validation function work by itself?</p>
            <code>src/student.test.js</code>
          </article>
          <article className="test-card">
            <span className="number">02</span>
            <h3>Integration test</h3>
            <p>Does the form work with the API response and update the page?</p>
            <code>src/App.test.jsx</code>
          </article>
          <article className="test-card">
            <span className="number">03</span>
            <h3>End-to-end test</h3>
            <p>Can a real browser register a student through the running app and server?</p>
            <code>e2e/registration.spec.js</code>
          </article>
        </div>
      </section>
      <footer>Built for learning · React + Vite + Vitest + Playwright</footer>
    </main>
  );
}

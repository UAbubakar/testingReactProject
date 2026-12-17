# Student Registration — Three Testing Types

A small React + Vite website demonstrating:

1. **Unit testing** with Vitest: test the `validateStudentName` function in isolation.
2. **Integration testing** with Vitest + React Testing Library: test the registration form, its API request (mocked), and the resulting page update together.
3. **End-to-end testing** with Playwright: open a real browser, use the website, and send a request to the running demo API server.

## Requirements

- Node.js 20 or later recommended
- npm

## Install

```bash
npm install
npx playwright install chromium
```

## Run the website

Open two terminals in this project folder.

Terminal 1 — start the API:

```bash
npm run server
```

Terminal 2 — start the React website:

```bash
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

The API keeps data in memory. Restarting the API server clears the student list.

## Run the tests

### 1. Unit tests

```bash
npx vitest run src/student.test.js
```

Read `src/student.js` and `src/student.test.js`. These tests check only the name-validation function.

### 2. Integration tests

```bash
npx vitest run src/App.test.jsx
```

Read `src/App.jsx` and `src/App.test.jsx`. React Testing Library renders the component and simulates a user. The `fetch` function is mocked, so this test does not depend on the real API server.

### 3. End-to-end test

```bash
npm run test:e2e
```

Playwright starts the API and website, opens Chromium, registers a student, and checks the result. The test uses the real demo API process rather than a mocked `fetch` call.

## Run all unit and integration tests

```bash
npm test
```

This runs the Vitest tests. Playwright E2E tests are run separately with `npm run test:e2e`.

## Where to look

```text
src/
  student.js             # Small business rule
  student.test.js        # UNIT test
  App.jsx                # Website and registration workflow
  App.test.jsx           # INTEGRATION tests
  test-setup.js          # Testing Library setup
server/
  index.js               # Tiny in-memory API server
 e2e/
  registration.spec.js   # END-TO-END browser test
```

## The important distinction

- Unit: Is this one function correct?
- Integration: Do the form, component, and API interaction work together? (The API is mocked here.)
- E2E: Can a user complete the workflow in a browser against the running application and API?

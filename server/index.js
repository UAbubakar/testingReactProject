import { createServer } from 'node:http';

// In-memory data keeps this learning example small. Restarting the server resets it.
let students = [];
let nextId = 1;

const server = createServer(async (request, response) => {
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (request.method === 'OPTIONS') {
    response.writeHead(204).end();
    return;
  }

  if (request.url === '/api/students' && request.method === 'GET') {
    response.writeHead(200).end(JSON.stringify(students));
    return;
  }

  if (request.url === '/api/students' && request.method === 'POST') {
    let body = '';
    for await (const chunk of request) body += chunk;
    try {
      const { name } = JSON.parse(body);
      if (typeof name !== 'string' || name.trim().length < 2) {
        response.writeHead(400).end(JSON.stringify({ error: 'Invalid name' }));
        return;
      }
      const student = { id: nextId++, name: name.trim() };
      students.push(student);
      response.writeHead(201).end(JSON.stringify(student));
    } catch {
      response.writeHead(400).end(JSON.stringify({ error: 'Invalid JSON' }));
    }
    return;
  }

  response.writeHead(404).end(JSON.stringify({ error: 'Not found' }));
});

server.listen(3001, '127.0.0.1', () => {
  console.log('Demo API listening at http://127.0.0.1:3001');
});

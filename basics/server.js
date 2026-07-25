const http = require('http');

const server = http.createServer((req, res) => {
  res.write('Welcome to my Node.js Server!');
  res.end();
});

server.listen(3001, () => {
  console.log('Server is running on http://localhost:3001');
});

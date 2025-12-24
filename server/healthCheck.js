const http = require('http');
const url = 'http://localhost:4000/api/health';

console.log('Checking', url);
const req = http.get(url, (res) => {
  console.log('Status:', res.statusCode);
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    console.log('Body:', data);
    process.exit(0);
  });
});
req.on('error', (err) => {
  console.error('Request error:', err.message);
  process.exit(2);
});

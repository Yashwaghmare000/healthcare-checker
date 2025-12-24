const http = require('http');

const phoneArg = process.argv[2] || '+919226585517';
const emailArg = process.argv[3] || `test+${Date.now()}@example.com`;

console.log('Starting testSignup.js');
console.log('Using phone:', phoneArg);
console.log('Posting to: http://localhost:4000/api/signup');

const payload = JSON.stringify({
  name: 'Test Signup',
  email: emailArg,
  phone: phoneArg,
  password: 'TestPass123!'
});

const options = {
  hostname: 'localhost',
  port: 4000,
  path: '/api/signup',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
};

const req = http.request(options, (res) => {
  console.log(`HTTP ${res.statusCode}`);
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log('Response JSON:', parsed);
    } catch (e) {
      console.log('Response body:', data);
    }
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('Request error:', err.message);
  process.exit(1);
});

req.write(payload);
req.end();

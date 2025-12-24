require('dotenv').config({ path: __dirname + '/.env' });
const twilio = require('twilio');

const to = process.argv[2];
if (!to) {
  console.error('Usage: node sendTestSms.js <to-phone-in-E.164>');
  process.exit(1);
}

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER } = process.env;
if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
  console.error('Missing Twilio env vars. Check .env');
  process.exit(1);
}

const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

console.log('Sending test SMS');
console.log('From:', TWILIO_PHONE_NUMBER);
console.log('To:', to);

client.messages.create({
  body: 'Test SMS from Healthcare Checker — ignore.',
  from: TWILIO_PHONE_NUMBER,
  to: to
}).then(msg => {
  console.log('Message sent:', msg.sid);
  console.log(JSON.stringify(msg, null, 2));
  process.exit(0);
}).catch(err => {
  console.error('Twilio error:');
  if (err.code) console.error('Error code:', err.code);
  if (err.status) console.error('HTTP status:', err.status);
  console.error('Message:', err.message);
  if (err.moreInfo) console.error('More info:', err.moreInfo);
  console.error('Full error:', err);
  process.exit(2);
});

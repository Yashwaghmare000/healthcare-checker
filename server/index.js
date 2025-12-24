const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const twilio = require('twilio');
require('dotenv').config(); // Load environment variables from .env

const aiEngine = require('./ai-engine');

const USERS_FILE = path.join(__dirname, 'users.json');
const JWT_SECRET = 'replace_this_secret_in_production';

// Twilio configuration - Get from https://www.twilio.com/console
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID || 'your_account_sid';
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN || 'your_auth_token';
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER || '+1234567890'; // Your Twilio phone number

let twilioClient;
try {
  if (TWILIO_ACCOUNT_SID !== 'your_account_sid') {
    twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
    console.log('✅ Twilio configured - SMS will be sent to user phones');
  }
} catch (e) {
  console.log('⚠️  Twilio not configured. SMS will be logged to console only.');
}

function readUsers() {
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Simple email sender (in production, use nodemailer or SendGrid)
function sendOtpEmail(email, otp) {
  // For development, we just log it
  // In production, use: const nodemailer = require('nodemailer');
  console.log(`📧 OTP for ${email}: ${otp} (Valid for 1 minute)`);
  // You could also save this to a log file or send via email service
  return true;
}

// Send OTP via SMS using Twilio
function sendOtpSms(phone, otp) {
  if (twilioClient) {
    // Send real SMS via Twilio. Prefer Messaging Service SID if provided.
    const msgParams = {
      body: `Your Healthcare Checker verification code is: ${otp}. Valid for 1 minute.`,
      to: phone
    };
    if (process.env.TWILIO_MESSAGING_SERVICE_SID) {
      msgParams.messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
    } else {
      msgParams.from = TWILIO_PHONE_NUMBER;
    }

    // Return the promise so callers/tests can observe result/errors
    return twilioClient.messages.create(msgParams)
      .then(message => {
        console.log(`✅ SMS sent to ${phone}. Message SID: ${message.sid}`);
        return message;
      }).catch(err => {
        console.log(`❌ Failed to send SMS to ${phone}: ${err.message}`);
        if (err.code) console.log('Twilio error code:', err.code);
        if (err.moreInfo) console.log('More info:', err.moreInfo);
        throw err;
      });
  } else {
    // Development fallback - just log it
    console.log(`📱 OTP for ${phone}: ${otp} (Valid for 1 minute)`);
    return Promise.resolve(true);
  }
}

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple request logger to help debug fetch issues
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.post('/api/signup', async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !password || (!email && !phone)) {
    return res.status(400).json({ error: 'Name, password and email or phone are required' });
  }

  const users = readUsers();
  if (email && users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already in use' });
  }
  if (phone && users.find(u => u.phone === phone)) {
    return res.status(400).json({ error: 'Phone already in use' });
  }

  const hash = await bcrypt.hash(password, 10);
  const otp = generateOtp(); // Generate OTP for both email and phone
  const otpExpiry = Date.now() + 1 * 60 * 1000; // 1 minute expiry

  const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  const user = {
    id,
    name,
    email: email || null,
    phone: phone || null,
    passwordHash: hash,
    verified: false, // Always require verification now
    otp: otp,
    otpExpiry,
    profile: {}
  };

  users.push(user);
  writeUsers(users);

  // Send OTP to email
  const sendTasks = [];
  if (email) sendTasks.push(Promise.resolve().then(() => sendOtpEmail(email, otp)));
  if (phone) sendTasks.push(sendOtpSms(phone, otp));

  // Run send tasks but handle errors so they don't create unhandled rejections
  if (sendTasks.length) {
    Promise.allSettled(sendTasks).then(results => {
      results.forEach((r, i) => {
        if (r.status === 'rejected') {
          console.log('OTP send task failed:', r.reason && (r.reason.message || r.reason));
        }
      });
    });
  }

  // Return OTP for development/testing purposes
  res.json({ 
    ok: true, 
    message: 'User created. Check your email or phone for verification code.',
    identifier: email || phone,
    otp: otp // For development/testing only - remove in production
  });
});

app.post('/api/verify-otp', (req, res) => {
  const { identifier, otp } = req.body; // identifier can be email or phone
  if (!identifier || !otp) return res.status(400).json({ error: 'identifier and otp required' });

  const users = readUsers();
  const user = users.find(u => (u.email === identifier || u.phone === identifier) && u.otp === otp);
  
  if (!user) return res.status(400).json({ error: 'Invalid code or email/phone' });
  
  // Check if OTP has expired
  if (user.otpExpiry && Date.now() > user.otpExpiry) {
    return res.status(400).json({ error: 'OTP expired. Please request a new code.' });
  }

  user.verified = true;
  user.otp = null;
  user.otpExpiry = null;
  writeUsers(users);

  const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ ok: true, token, message: 'Email verified successfully!' });
});

// Resend OTP to an existing user (by email or phone)
app.post('/api/resend-otp', (req, res) => {
  const { identifier } = req.body; // email or phone
  if (!identifier) return res.status(400).json({ error: 'identifier required' });

  const users = readUsers();
  const user = users.find(u => u.email === identifier || u.phone === identifier);
  if (!user) return res.status(404).json({ error: 'User not found' });

  // Generate and set new OTP
  const otp = generateOtp();
  const otpExpiry = Date.now() + 1 * 60 * 1000;
  user.otp = otp;
  user.otpExpiry = otpExpiry;
  user.verified = false;
  writeUsers(users);

  // Send OTP
  if (user.email) sendOtpEmail(user.email, otp);
  if (user.phone) sendOtpSms(user.phone, otp);

  // Return OTP in development for testing
  return res.json({ ok: true, message: 'OTP resent', identifier: user.email || user.phone, otp });
});

app.post('/api/login', async (req, res) => {
  const { identifier, password } = req.body; // identifier can be email or phone
  if (!identifier || !password) return res.status(400).json({ error: 'identifier and password required' });

  const users = readUsers();
  const user = users.find(u => u.email === identifier || u.phone === identifier);
  if (!user) return res.status(400).json({ error: 'User not found' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  if (user.phone && !user.verified) return res.status(400).json({ error: 'phone_not_verified' });

  const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ ok: true, token });
});

app.get('/api/me', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.split(' ')[1];
  try {
    const data = jwt.verify(token, JWT_SECRET);
    const users = readUsers();
    const user = users.find(u => u.id === data.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const safe = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      verified: user.verified,
      profile: user.profile
    };
    res.json({ ok: true, user: safe });
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
});

// ===== AI ENDPOINTS (MIND-BLOWING FEATURES) =====

// AI Symptom Analyzer - Uses machine learning to diagnose
app.post('/api/ai/analyze-symptoms', (req, res) => {
  const { symptoms, userHistory } = req.body;
  if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
    return res.status(400).json({ error: 'Symptoms array required' });
  }

  try {
    const analysis = aiEngine.analyzeSymptomLocally(symptoms, userHistory || {});
    res.json({ ok: true, analysis });
  } catch (err) {
    console.error('Symptom analysis error:', err);
    res.status(500).json({ error: 'Failed to analyze symptoms' });
  }
});

// AI Wellness Profile Generator
app.post('/api/ai/wellness-profile', (req, res) => {
  const { userData } = req.body;
  if (!userData) {
    return res.status(400).json({ error: 'User data required' });
  }

  try {
    const profile = aiEngine.generateWellnessProfile(userData);
    res.json({ ok: true, profile });
  } catch (err) {
    console.error('Wellness profile error:', err);
    res.status(500).json({ error: 'Failed to generate wellness profile' });
  }
});

// AI Drug Interaction Checker
app.post('/api/ai/check-interactions', (req, res) => {
  const { medications } = req.body;
  if (!medications || !Array.isArray(medications)) {
    return res.status(400).json({ error: 'Medications array required' });
  }

  try {
    const interactions = aiEngine.checkDrugInteractions(medications);
    res.json({ ok: true, interactions, safe: interactions.length === 0 });
  } catch (err) {
    console.error('Drug interaction error:', err);
    res.status(500).json({ error: 'Failed to check interactions' });
  }
});

// AI Medical Knowledge Base - Get all available conditions and symptoms
app.get('/api/ai/knowledge-base', (req, res) => {
  res.json({ ok: true, knowledgeBase: aiEngine.MEDICAL_KNOWLEDGE_BASE });
});

// AI Personalized Health Recommendations
app.post('/api/ai/recommendations', (req, res) => {
  const { symptoms, age, lifestyle } = req.body;
  if (!symptoms) {
    return res.status(400).json({ error: 'Symptoms required' });
  }

  try {
    const recommendations = aiEngine.generateRecommendations(symptoms);
    const riskLevel = aiEngine.calculateRiskLevel(symptoms);
    const urgency = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High', CRITICAL: 'Critical' }[riskLevel];
    
    res.json({ 
      ok: true, 
      recommendations,
      riskLevel,
      urgency,
      conditions: aiEngine.identifyConditions(symptoms)
    });
  } catch (err) {
    console.error('Recommendations error:', err);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

const DEFAULT_PORT = Number(process.env.PORT) || 4000;

function tryListen(port, attemptsLeft = 3) {
  const server = app.listen(port, () => console.log(`Auth server running at http://localhost:${port}`));
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.log(`Port ${port} in use, trying ${port + 1}...`);
      setTimeout(() => tryListen(port + 1, attemptsLeft - 1), 200);
    } else {
      console.error('Server failed to start:', err);
      process.exit(1);
    }
  });
}

tryListen(DEFAULT_PORT);

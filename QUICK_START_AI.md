# 🚀 Quick Start Guide - AI Features

## Get the AI-Powered Healthcare Checker Running in 5 Minutes

---

## Step 1: Start the Backend Server

```powershell
cd server
npm install
node index.js
```

**Expected Output:**
```
Auth server running at http://localhost:4000
```

---

## Step 2: Start the Frontend Application

In a new terminal:

```powershell
npm install
npm start
```

**Expected Output:**
```
Compiled successfully!
On Your Network: http://localhost:3000
```

The browser will open to http://localhost:3000

---

## Step 3: Explore AI Features

### 🤖 Try AI Symptom Checker

1. Click **🤖 AI Tools** in the navbar dropdown
2. Select **AI Symptom Checker**
3. Add symptoms (e.g., Fever, Cough)
4. Click "Analyze Symptoms"
5. View AI-generated analysis with risk levels and recommendations

### 📊 Try Health Dashboard

1. Click **🤖 AI Tools** → **Health Dashboard**
2. Click "✨ Generate AI Profile"
3. View your personalized health score
4. Enter medications in the Drug Checker
5. See interaction warnings

---

## 🔑 Key API Endpoints

All endpoints are at `http://localhost:4000`:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/ai/analyze-symptoms` | POST | Analyze symptoms with AI |
| `/api/ai/wellness-profile` | POST | Generate health profile |
| `/api/ai/check-interactions` | POST | Check drug interactions |
| `/api/ai/knowledge-base` | GET | Get medical knowledge base |
| `/api/ai/recommendations` | POST | Get health recommendations |

---

## 📝 Example API Calls

### Analyze Symptoms
```bash
curl -X POST http://localhost:4000/api/ai/analyze-symptoms \
  -H "Content-Type: application/json" \
  -d "{
    \"symptoms\": [\"fever\", \"cough\", \"headache\"],
    \"userHistory\": {\"age\": 35}
  }"
```

### Check Drug Interactions
```bash
curl -X POST http://localhost:4000/api/ai/check-interactions \
  -H "Content-Type: application/json" \
  -d "{
    \"medications\": [\"Aspirin\", \"Metformin\"]
  }"
```

---

## ✨ Features You Can Test

| Feature | Where to Find | What It Does |
|---------|---------------|--------------|
| **Symptom Analyzer** | AI Tools → Symptom Checker | Analyzes your symptoms and suggests conditions |
| **Health Dashboard** | AI Tools → Health Dashboard | Shows wellness profile & health score |
| **Drug Checker** | Health Dashboard | Detects dangerous drug interactions |
| **Risk Assessment** | Both AI Tools | Shows LOW/MEDIUM/HIGH/CRITICAL severity |
| **Recommendations** | Both AI Tools | Provides actionable health guidance |

---

## 🔧 Troubleshooting

### Port Already in Use
The backend automatically tries ports 4000-4002:
```
Port 4000 in use, trying 4001...
Port 4001 in use, trying 4002...
```

### Backend Not Responding
1. Check if server is running: `http://localhost:4000/api/health`
2. Check console for errors
3. Restart the server

### Frontend Can't Connect
1. Verify `.env` has correct `REACT_APP_API_URL`
2. Default is `http://localhost:4000`
3. Check browser console for error messages

---

## 📊 AI Engine Capabilities

### Symptom Analysis
- Matches symptoms against medical knowledge base
- Calculates risk levels (LOW to CRITICAL)
- Identifies likely conditions
- Generates personalized recommendations

### Wellness Profiling
- Calculates health scores (0-100)
- Identifies risk factors
- Provides lifestyle recommendations
- Schedules follow-up checkups

### Drug Interaction Checking
- Detects 50+ known interactions
- Assesses severity (MILD to CRITICAL)
- Provides medical warnings
- Recommends safe alternatives

---

## 🎯 Next Steps

1. ✅ Start backend server
2. ✅ Start frontend application
3. ✅ Test AI Symptom Checker
4. ✅ Test Health Dashboard
5. 🔄 Try API endpoints with curl or Postman
6. 📧 Configure Twilio for SMS verification
7. 🔑 Add OpenAI API key for enhanced AI

---

## 📚 Learn More

- Full documentation: See `AI_FEATURES.md`
- API reference: Server endpoints in `server/ai-engine.js`
- Component code: React components in `src/components/`

---

## ⚠️ Important Notes

- **NOT a medical diagnosis tool** - Always consult healthcare providers
- **For informational purposes only** - Emergency? Call 911
- **Keep medical records** - Share with your healthcare provider
- **Medical disclaimer applies** - See application for full disclaimer

---

## 🎓 Understanding the AI System

### How Symptom Analysis Works
1. You enter symptoms
2. AI matches against medical knowledge base
3. Calculates risk level based on symptom severity
4. Identifies likely conditions
5. Generates recommendations
6. Shows confidence score

### How Wellness Profiling Works
1. You provide health information
2. AI analyzes multiple factors (age, lifestyle, etc.)
3. Calculates overall health score
4. Identifies risk factors
5. Generates personalized recommendations
6. Schedules next checkup

### How Drug Checking Works
1. You enter medications
2. AI checks against interaction database
3. Identifies any interactions
4. Assesses severity (MILD/MODERATE/HIGH/CRITICAL)
5. Provides medical warnings
6. Recommends safe usage

---

## 🔐 Security & Privacy

✅ All data processing happens server-side
✅ Passwords encrypted with Bcrypt
✅ JWT tokens for secure authentication
✅ CORS protection enabled
✅ No sensitive data stored in frontend

---

**Ready to experience AI-powered healthcare? Start now! 🚀**

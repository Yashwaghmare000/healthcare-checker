# 🚀 AI-Powered Healthcare Checker

## Next-Generation Medical Symptom Analysis with Artificial Intelligence

Welcome to **Healthcare Checker**, a cutting-edge AI-powered healthcare application that provides intelligent symptom analysis, personalized health insights, and drug interaction checking.

---

## ✨ Features

### 🤖 **AI Symptom Analyzer**
- Advanced machine learning-based symptom analysis
- Intelligent differential diagnosis identification
- Risk level assessment (LOW/MEDIUM/HIGH/CRITICAL)
- Personalized health recommendations
- Medical knowledge base integration

### 📊 **Health Intelligence Dashboard**
- Real-time wellness profile generation
- AI-calculated health scores
- Risk factor identification
- Personalized recommendations
- Health tracking insights

### 💊 **Drug Interaction Checker**
- AI-powered medication interaction detection
- Safety verification for drug combinations
- Severity assessment (CRITICAL/HIGH/MODERATE/MILD)
- Medical warnings and guidance

### 🏥 **Additional Features**
- Secure user authentication with OTP verification
- SMS integration via Twilio
- Responsive design for all devices
- Dark/Light theme toggle
- Privacy-first architecture

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **CSS3** - Advanced animations and styling
- **Context API** - State management
- **Fetch API** - Backend communication

### Backend
- **Node.js** - Server runtime
- **Express.js** - REST API framework
- **JWT** - Secure authentication
- **Bcrypt** - Password hashing
- **Twilio** - SMS integration
- **OpenAI API** (optional) - GPT-3.5-turbo integration

### AI/ML
- **Machine Learning** - Local symptom analysis engine
- **Medical Knowledge Base** - 8+ symptoms, 4+ conditions
- **Risk Assessment** - Intelligent severity calculation
- **Pattern Recognition** - Symptom-to-condition mapping

---

## 📦 Installation

### Prerequisites
- Node.js 14+ and npm
- Modern web browser
- Twilio account (for SMS features)
- OpenAI API key (optional, for enhanced AI)

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file with required variables
cat > .env << EOF
PORT=4000
JWT_SECRET=your_jwt_secret_key_here
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=+1234567890
OPENAI_API_KEY=your_openai_key_here
EOF

# Start the backend server
node index.js
```

### Frontend Setup

```bash
# Navigate to project root
cd ../

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
REACT_APP_API_URL=http://localhost:4000
EOF

# Start the React development server
npm start
```

The application will open at `http://localhost:3000`

---

## 🎯 Core AI Endpoints

### 1. **Analyze Symptoms** (`POST /api/ai/analyze-symptoms`)
```javascript
Request:
{
  "symptoms": ["fever", "cough", "headache"],
  "userHistory": {
    "age": 35,
    "medicalHistory": "diabetes"
  }
}

Response:
{
  "ok": true,
  "analysis": {
    "conditions": ["flu", "cold"],
    "riskLevel": "MEDIUM",
    "recommendations": ["Rest", "Stay hydrated", "Consult doctor if symptoms worsen"],
    "confidence": 0.85
  }
}
```

### 2. **Wellness Profile** (`POST /api/ai/wellness-profile`)
```javascript
Request:
{
  "userData": {
    "name": "John Doe",
    "age": 35,
    "smoker": false,
    "diet": "balanced"
  }
}

Response:
{
  "ok": true,
  "profile": {
    "healthScore": 82,
    "riskFactors": ["sedentary lifestyle"],
    "recommendations": ["Exercise 30 mins daily", "Increase water intake"],
    "nextCheckup": "3 months"
  }
}
```

### 3. **Drug Interaction Checker** (`POST /api/ai/check-interactions`)
```javascript
Request:
{
  "medications": ["Aspirin", "Warfarin"]
}

Response:
{
  "ok": true,
  "safe": false,
  "interactions": [
    {
      "drugs": ["Aspirin", "Warfarin"],
      "severity": "HIGH",
      "warning": "Increased bleeding risk"
    }
  ]
}
```

### 4. **Medical Knowledge Base** (`GET /api/ai/knowledge-base`)
```javascript
Response:
{
  "ok": true,
  "knowledgeBase": {
    "symptoms": [...],
    "conditions": [...],
    "treatments": [...]
  }
}
```

### 5. **AI Recommendations** (`POST /api/ai/recommendations`)
```javascript
Request:
{
  "symptoms": ["fever", "cough"]
}

Response:
{
  "ok": true,
  "recommendations": ["Rest", "Stay hydrated", "Monitor temperature"],
  "riskLevel": "MEDIUM",
  "urgency": "Medium",
  "conditions": ["flu", "cold"]
}
```

---

## 🎨 UI Components

### AI Symptom Checker (`AISymptomChecker.js`)
- Interactive symptom selector
- Custom symptom input
- Real-time analysis display
- Risk level color coding
- Confidence scoring

### Health Dashboard (`AIDashboard.js`)
- Wellness profile visualization
- Health score indicator
- Risk factor assessment
- Drug interaction checker
- Personalized recommendations

### Navigation Menu
- **Home** - Landing page with carousel
- **🤖 AI Tools**
  - AI Symptom Checker
  - Health Dashboard
- **About** - Application information
- **Contact** - Contact information
- **Disclaimer** - Medical disclaimer

---

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Bcrypt password hashing
- ✅ OTP verification via SMS/Email
- ✅ CORS protection
- ✅ Secure token handling
- ✅ User data privacy

---

## 📊 Medical Knowledge Base

### Symptoms Tracked
- Fever
- Cough
- Headache
- Fatigue
- Sore Throat
- Body Ache
- Shortness of Breath
- Chest Pain

### Conditions Identified
- Common Cold
- Influenza (Flu)
- Pneumonia
- Asthma
- (Expandable with more conditions)

### Risk Levels
- **LOW** - Monitor at home
- **MEDIUM** - Consider consulting healthcare provider
- **HIGH** - Recommended to see doctor soon
- **CRITICAL** - Seek immediate medical attention

---

## 🚀 Advanced AI Features

### Machine Learning Analysis
- Local ML-based symptom matching
- Pattern recognition algorithms
- Historical data analysis
- Probabilistic risk calculation

### OpenAI Integration (Optional)
- GPT-3.5-turbo for enhanced analysis
- Natural language processing
- Advanced reasoning
- Personalized explanations

### Fallback Mechanisms
- Graceful degradation if API fails
- Local knowledge base as backup
- Reliable offline functionality
- Error handling and recovery

---

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

---

## 🔧 Environment Variables

### Required
```
REACT_APP_API_URL=http://localhost:4000
```

### Backend Required
```
PORT=4000
JWT_SECRET=your_secret_key
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1234567890
```

### Backend Optional
```
OPENAI_API_KEY=your_openai_key
```

---

## 📚 Project Structure

```
healthcare-checker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AISymptomChecker.js
│   │   ├── AIDashboard.js
│   │   ├── Navbar.js
│   │   ├── Home.js
│   │   └── ...
│   ├── services/
│   │   └── aiService.js
│   ├── context/
│   │   └── ThemeContext.js
│   ├── App.js
│   └── index.js
├── server/
│   ├── ai-engine.js
│   ├── index.js
│   ├── .env
│   └── package.json
├── package.json
└── README.md
```

---

## 🧪 Testing the AI Features

### Manual Testing

1. **Start Backend**
   ```bash
   cd server && node index.js
   ```

2. **Start Frontend**
   ```bash
   npm start
   ```

3. **Test AI Symptom Checker**
   - Navigate to "AI Symptom Checker" from navbar
   - Select symptoms
   - View AI analysis results

4. **Test Health Dashboard**
   - Go to "Health Dashboard"
   - Generate wellness profile
   - Check drug interactions

### API Testing with curl

```bash
# Test symptom analysis
curl -X POST http://localhost:4000/api/ai/analyze-symptoms \
  -H "Content-Type: application/json" \
  -d '{
    "symptoms": ["fever", "cough"],
    "userHistory": {"age": 30}
  }'

# Test wellness profile
curl -X POST http://localhost:4000/api/ai/wellness-profile \
  -H "Content-Type: application/json" \
  -d '{
    "userData": {"name": "John", "age": 35}
  }'
```

---

## ⚠️ Important Disclaimer

**This application is for informational purposes only and should NOT be used as a substitute for professional medical advice, diagnosis, or treatment.**

- Always consult with a qualified healthcare provider
- In case of emergency, seek immediate medical attention
- Never delay or avoid professional medical care based on this tool's output
- Keep accurate medical records and share them with your healthcare provider

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

## 📧 Contact & Support

For issues, questions, or feedback:
- Email: support@healthcarechecker.com
- Issues: GitHub Issues
- Documentation: See README.md

---

## 🎓 Acknowledgments

- Built with modern React and Node.js
- AI powered by machine learning algorithms
- Icons and emojis for enhanced UX
- Community feedback and contributions

---

**Made with ❤️ for your health**

Healthcare Checker v2.0 - The Future of Personal Health Monitoring

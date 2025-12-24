<<<<<<< HEAD
# 🏥 Healthcare Checker

A modern web application for symptom analysis and health information with interactive features, sound effects, and dark/light theme support.

## 🌟 Features

- **💊 Symptom Analysis** - Analyze symptoms and get disease predictions
- **🎵 Interactive Sound Effects** - 10 unique Web Audio synthesized sounds
- **🌙 Dark/Light Theme** - Toggle between dark and light modes
- **🔒 Secure Authentication** - JWT-based authentication with OTP verification
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🎨 Beautiful UI** - Modern, professional interface with smooth animations
- **📊 Patient Records** - Store and manage patient information

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Yashwaghmare000/healthcare-checker.git
cd healthcare-checker

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Configuration

Create `.env` file in the root directory:
```env
REACT_APP_API_URL=http://localhost:4000
```

Create `server/.env` file with Twilio credentials (optional for SMS):
```env
PORT=4000
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_phone_number
```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd server
node index.js
# Server runs on http://localhost:4000
```

**Terminal 2 - Start React Frontend:**
```bash
npm start
# App opens on http://localhost:3000
```
=======
# 🏥 HealthCare Checker - Symptom Analysis Tool

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=flat-square&logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)](https://github.com)

> A modern, user-friendly React web application that helps users analyze their symptoms and get personalized insights about possible health conditions, with professional recommendations on when to seek medical help.

---

## ✨ Key Features

### 🎯 Core Functionality
- **Patient Information Form** - Securely collect personal health data with validation
- **Symptom Assessment** - Comprehensive symptom selection from diverse conditions
- **Intelligent Analysis** - Advanced matching algorithm for disease identification
- **Detailed Results** - Professional breakdown of potential conditions with:
  - Match percentage & confidence scores
  - Comprehensive disease descriptions
  - Common associated symptoms
  - Risk factors & complications
  - Expert recommendations
  - Emergency warning signs

### 🎨 User Experience
- **Healthcare-Themed Design** - Professional gradient UI (purple/blue palette)
- **Interactive Carousel** - Auto-rotating health tips on home page
- **Smooth Animations** - Fluid transitions with fade-in, slide, and bounce effects
- **Responsive Layout** - Perfect rendering on desktop, tablet, and mobile
- **Accessibility** - WCAG compliant focus states and semantic HTML

### 🔐 Privacy & Performance
- **Zero Data Storage** - All information stays on your device
- **Fast Loading** - Optimized React components with efficient rendering
- **Print-Friendly** - Export results directly to PDF or paper
- **Offline Capable** - Works without internet connection after initial load
>>>>>>> f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive documentation)

## 📁 Project Structure

```
healthcare-checker/
<<<<<<< HEAD
├── public/
│   └── index.html
├── server/
│   ├── index.js           # Express server
│   ├── package.json
│   ├── .env               # Twilio credentials
│   ├── users.json         # User database
│   └── node_modules/
├── src/
│   ├── components/
│   │   ├── Home.js        # Landing page
│   │   ├── Navbar.js      # Navigation bar
│   │   ├── PatientForm.js # Patient info form
│   │   ├── SymptomChecker.js # Symptom analysis
│   │   ├── Results.js     # Analysis results
│   │   ├── Auth/          # Login/Signup components
│   │   ├── About.js       # About page
│   │   ├── Contact.js     # Contact page
│   │   └── SoundControl.js # Sound controls
│   ├── services/
│   │   └── soundService.js # Web Audio API sounds
│   ├── context/
│   │   └── ThemeContext.js # Dark/Light theme
│   ├── styles/
│   │   └── theme.css      # Theme variables
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
├── .gitignore
├── LICENSE
└── README.md
```

## 🎵 Sound Effects

The application includes 10 professional Web Audio synthesized sounds:
- Click sound (0.1s beep)
- Success sound (three-note chime)
- Error sound (warning beep)
- Hover sound (subtle tone)
- Processing sound (wobbling effect)
- Submit sound (upward sweep)
- Alert sound (two-tone)
- Notification sound (soft chime)
- Transition sound (descending sweep)
- Health check complete (ascending melody)

All sounds are **synthesized in real-time** - no external audio files needed!

## 🌐 API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - User login
- `POST /api/verify-otp` - Verify OTP
- `GET /api/me` - Get current user info

### Health Analysis
- `POST /api/analyze` - Analyze symptoms
- `GET /api/diseases` - Get disease database

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **CSS3** - Styling with animations
- **Web Audio API** - Sound synthesis
- **Context API** - State management
=======
│
├── 📄 public/
│   ├── index.html              # Main HTML entry point
│   └── favicon.ico             # App icon
│
├── 📂 src/
│   ├── 📂 components/          # React components
│   │   ├── Home.js             # Landing page with carousel
│   │   ├── Home.css            # Home page styles & animations
│   │   ├── Navbar.js           # Navigation bar component
│   │   ├── Navbar.css          # Navbar styles
│   │   ├── PatientForm.js      # Patient info form (Step 1)
│   │   ├── PatientForm.css     # Form validation styles
│   │   ├── SymptomChecker.js   # Symptom selection (Step 2)
│   │   ├── SymptomChecker.css  # Symptom grid styles
│   │   ├── Results.js          # Results display (Step 3)
│   │   └── Results.css         # Results page styles
│   │
│   ├── 📂 utils/
│   │   └── diseaseDatabase.js  # Disease data & matching algorithm
│   │
│   ├── App.js                  # Root app component
│   ├── App.css                 # Global styles & animations
│   ├── index.js                # React DOM render
│   └── index.css               # Base styles
│
├── package.json                # Dependencies & scripts
├── .gitignore                  # Git ignore rules
├── README.md                   # This file
└── LICENSE                     # MIT License
```

### Component Overview

| Component | Purpose | State Managed |
|-----------|---------|---------------|
| **App.js** | Main orchestrator | currentPage, patientData, symptoms, results |
| **Navbar** | Navigation & branding | - |
| **Home** | Landing page | carouselIndex |
| **PatientForm** | Data collection | formData, errors |
| **SymptomChecker** | Symptom selection | selectedSymptoms, duration, severity |
| **Results** | Analysis display | - (receives props) |

## 🚀 Quick Start

### Prerequisites
- **Node.js** v14+ ([Download](https://nodejs.org))
- **npm** v6+ (included with Node.js)
- **Git** (for version control)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/healthcare-checker.git
cd healthcare-checker

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will reload when you make changes.

### Available Scripts

```bash
# Development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (⚠️ irreversible)
npm run eject
```
>>>>>>> f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive documentation)

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Bcrypt** - Password hashing
- **JWT** - Authentication tokens
- **Twilio** - SMS OTP (optional)

## 🎨 Themes

<<<<<<< HEAD
### Dark Theme
- Professional dark background
- Eye-friendly colors
- Reduced eye strain

### Light Theme
- Clean, bright interface
- High contrast
- Professional appearance

## 📝 Usage

1. **Sign Up** - Create an account with email/phone
2. **Verify Phone** - Enter OTP sent to your phone
3. **Patient Info** - Enter your health details
4. **Select Symptoms** - Choose from common symptoms or add custom ones
5. **Analyze** - Get AI-powered analysis and recommendations
6. **View Results** - See detailed results with health information
=======
## � User Workflow

```
┌─────────────────┐
│  1. Home Page   │ ← Welcome & browse health tips
└────────┬────────┘
         │
         ↓
┌─────────────────────────┐
│ 2. Patient Information  │ ← Enter name, age, gender, medical history
└────────┬────────────────┘
         │
         ↓
┌─────────────────────────┐
│ 3. Symptom Checker      │ ← Select symptoms & duration
└────────┬────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│ 4. Results & Recommendations        │ ← See matching diseases & guidance
└─────────────────────────────────────┘
```

### Symptom Matching Algorithm

The app uses a **percentage-based matching system**:

```javascript
Match % = (Matched Symptoms / Total Disease Symptoms) × 100
```

**Example:**
- Disease A has 6 symptoms
- User reported 4 of those symptoms
- Match percentage = (4/6) × 100 = **66.7%**

Results are sorted by match percentage (highest first).

## 📊 Disease Database

The comprehensive database includes **10 common medical conditions**:

### Respiratory Conditions
1. **Common Cold** 🤧
   - Duration: 3-7 days
   - Contagiousness: High
   - Symptoms: Sore throat, runny nose, sneezing, mild cough

2. **Influenza (Flu)** 🦠
   - Duration: 1-2 weeks
   - Severity: Moderate to High
   - Symptoms: High fever, body aches, fatigue, chills

3. **Acute Bronchitis** 💨
   - Duration: 2-3 weeks
   - Severity: Moderate
   - Symptoms: Persistent cough, mucus production, fatigue

4. **Asthma** 😮‍💨
   - Chronic condition
   - Severity: Variable
   - Symptoms: Shortness of breath, chest tightness, wheezing

### Immune Conditions
5. **Allergic Reactions** 🐱
   - Onset: Minutes to hours
   - Severity: Mild to Severe
   - Symptoms: Sneezing, itchy eyes, rashes, difficulty breathing

### Gastrointestinal
6. **Gastroenteritis** 🤢
   - Duration: 1-3 days
   - Severity: Mild to Moderate
   - Symptoms: Nausea, vomiting, diarrhea, stomach cramps

### Metabolic
7. **Diabetes** 🍬
   - Chronic condition
   - Types: Type 1, Type 2, Gestational
   - Symptoms: Thirst, frequent urination, fatigue, weight loss

### Neurological
8. **Migraine Headache** 😫
   - Duration: 4-72 hours
   - Severity: High
   - Symptoms: Severe headache, nausea, light sensitivity, throbbing pain

### Mental Health
9. **Anxiety Disorder** 😰
   - Chronic condition
   - Severity: Variable
   - Symptoms: Excessive worry, nervousness, rapid heartbeat, trembling

10. **Depression** 😢
    - Chronic condition
    - Severity: Variable
    - Symptoms: Persistent sadness, fatigue, loss of interest, concentration issues

Each disease entry includes:
- ✅ Symptom list
- 📝 Detailed description
- ⚠️ Risk factors
- 💊 Professional recommendations
- 🚨 Emergency warning signs
- ⏰ Urgency level (mild/moderate/severe)
>>>>>>> f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive documentation)

## 🔐 Security

- **Password Hashing** - Bcrypt encryption (10 salt rounds)
- **JWT Tokens** - Secure token-based authentication
- **OTP Verification** - Phone number verification via SMS
- **Protected Routes** - Authentication required for sensitive data
- **Environment Variables** - Sensitive data in .env files

<<<<<<< HEAD
## 📦 Dependencies

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-scripts": "5.0.1"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.0",
  "dotenv": "^16.0.3",
  "twilio": "^3.75.1"
}
```

## 🧪 Testing

```bash
# Run React tests
npm test

# Build for production
npm run build
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Yashwaghmare000**
- GitHub: [@Yashwaghmare000](https://github.com/Yashwaghmare000)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
=======
## �️ Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.2.0 | UI Framework |
| **React DOM** | 18.2.0 | DOM Rendering |
| **React Scripts** | 5.0.1 | Build & Development Tools |
| **CSS3** | ES2020 | Styling & Animations |
| **Webpack** | 5.x | Module Bundler |
| **Babel** | 7.x | JavaScript Transpiler |

### Architecture Highlights
- **Component-Based**: Modular, reusable React components
- **Hooks-Based State Management**: useState for form data and page navigation
- **CSS Modules**: Component-scoped styling with gradients and animations
- **Responsive Design**: Mobile-first approach with CSS Grid & Flexbox

## 🎯 Future Enhancements

- [ ] Expand disease database to 50+ conditions
- [ ] Add drug interaction checker
- [ ] Integrate with medical APIs for real-time data
- [ ] User accounts & medical history tracking
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Progressive Web App (PWA) offline support
- [ ] AI/ML integration for better predictions

## 🤝 Contributing

We welcome contributions! Here's how to help:

### 1. Fork & Clone
```bash
git clone https://github.com/yourusername/healthcare-checker.git
cd healthcare-checker
```

### 2. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes
- Follow existing code style
- Add comments for complex logic
- Test your changes

### 4. Commit & Push
```bash
git add .
git commit -m "Add: your feature description"
git push origin feature/your-feature-name
```

### 5. Create Pull Request
Open a PR with a clear description of changes.

### Guidelines
- ✅ Follow React best practices
- ✅ Write semantic HTML
- ✅ Add CSS animations for new elements
- ✅ Test on mobile devices
- ✅ Update README if needed

## 📞 Support & Contact

- **Issues**: [Report bugs on GitHub Issues](https://github.com/yourusername/healthcare-checker/issues)
- **Questions**: Create a GitHub Discussion
- **Email**: your.email@example.com
>>>>>>> f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive documentation)

## 📧 Contact

<<<<<<< HEAD
For questions or support, please open an issue on GitHub.

## 🚀 Deployment
=======
**MEDICAL DISCLAIMER**: This application is for **educational and informational purposes only**. 

### Not a Replacement for Professional Medical Care
- ❌ Do NOT use as a substitute for professional medical diagnosis
- ❌ Do NOT rely on this app for treatment decisions
- ❌ Do NOT delay seeking professional medical help

### When to Seek Immediate Help 🚨
Always call emergency services (911 in the US) if experiencing:
- Difficulty breathing
- Severe chest pain
- Loss of consciousness
- Severe allergic reactions
- Significant bleeding
- Signs of stroke

### Privacy & Data
- ✅ No data is collected or stored
- ✅ All information remains on your device
- ✅ No third-party sharing
- ✅ No cookies or tracking
 f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive )

### Deploy Frontend to Vercel/Netlify
```bash
npm run build
# Deploy the build/ folder
```

<<<<<<< HEAD
### Deploy Backend to Heroku
```bash
git subtree push --prefix server heroku main
```

## 📚 Documentation

- [Sound Effects Guide](SOUND_EFFECTS.md)
- [Sound Implementation](SOUND_IMPLEMENTATION.md)
- [Quick Start Guide](QUICK_START_AI.md)
- [Feature Index](FEATURE_INDEX.md)

## 🐛 Known Issues

None currently reported. Please open an issue if you find any.

## ✨ Future Enhancements

- [ ] Advanced AI-powered diagnosis
- [ ] Medical history tracking
- [ ] Doctor consultation integration
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Appointment scheduling

---

**Made with ❤️ for healthcare awareness**
=======
This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

## 🌟 Show Your Support

If this project helped you, please:
- ⭐ Star this repository
- 🍴 Fork it
- 💬 Share feedback
- 🙌 Contribute improvements

---

<div align="center">

### Made with ❤️ by Healthcare Developers

**Health Awareness Through Technology**

[Visit App](https://healthcare-checker.example.com) • [GitHub](https://github.com/yourusername/healthcare-checker) • [Report Issue](https://github.com/yourusername/healthcare-checker/issues)

</div>
>>>>>> f866d2f (Docs: Enhanced README with GitHub features, workflow diagram, and comprehensive documentation)

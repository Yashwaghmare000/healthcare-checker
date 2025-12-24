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

## 📁 Project Structure

```
healthcare-checker/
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

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Bcrypt** - Password hashing
- **JWT** - Authentication tokens
- **Twilio** - SMS OTP (optional)

## 🎨 Themes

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

## 🔐 Security

- **Password Hashing** - Bcrypt encryption (10 salt rounds)
- **JWT Tokens** - Secure token-based authentication
- **OTP Verification** - Phone number verification via SMS
- **Protected Routes** - Authentication required for sensitive data
- **Environment Variables** - Sensitive data in .env files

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

## 📧 Contact

For questions or support, please open an issue on GitHub.

## 🚀 Deployment

### Deploy Frontend to Vercel/Netlify
```bash
npm run build
# Deploy the build/ folder
```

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

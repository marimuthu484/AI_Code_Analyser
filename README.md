# 🚀 AI Code Analyser: Intelligent Recruitment & Assessment Platform

AI Code Analyser is a state-of-the-art recruitment platform designed to streamline coding assessments with advanced AI proctoring, real-time telemetry, and automated intelligence reporting. Built on the MERN stack with a Python-based ML service, it ensures assessment integrity while providing recruiters with deep insights into candidate behavior.

---

## ✨ Key Features

### 🛡️ AI Proctoring & Anti-Cheat
- **Native Monaco Paste Detection**: Accurate tracking of copy-paste events directly within the editor.
- **Behavioral Analytics**: Monitoring of tab switches, focus loss, and idle time.
- **Telemetry Insights**: Real-time tracking of keystroke dynamics and coding patterns.
- **Classification Logic**: Automated risk assessment (Genuine, Review Needed, Suspicious) based on behavioral anomalies.

### 📊 Recruiter Intelligence Dashboard
- **Live Assessment Tracking**: Monitor active sessions and completion rates.
- **Manual Audit Panel**: Recruiter override for AI classifications with internal notes.
- **Candidate Evaluation History**: View all previous assessments for a specific candidate.
- **PDF Report Generation**: Professional "Intel Reports" summarizing performance and authenticity.

### 💻 Developer Experience
- **Multi-language Support**: Python, JavaScript, Java, and C++ integration via Piston API.
- **Real-time Terminal**: Interactive terminal with `stdin` support for dynamic testing.
- **Premium UI/UX**: Modern, responsive dashboard with heavy glassmorphism and motion dynamics.

---

## 🏗️ Architecture

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide icons.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **ML Service**: Python, Flask, Scikit-learn (for behavior analysis).
- **Execution Engine**: Piston API integration for secure code execution.

---

## 🚦 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB
- Python 3.8+ (for ML service)

### Backend Setup
1. Navigate to `/backend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ML_SERVICE_URL=http://localhost:8000
   VITE_API_URL=http://localhost:5173
   ```
4. Start the server: `npm run dev`

### Frontend Setup
1. Navigate to `/frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the app: `npm run dev`

### ML Service Setup
1. Navigate to `/ml-service`
2. Create virtual environment: `python -m venv venv`
3. Install dependencies: `pip install -r requirements.txt`
4. Start the service: `python app.py`

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is licensed under the MIT License.

---
Developed with ❤️ by [Marimuthu](https://github.com/marimuthu484)

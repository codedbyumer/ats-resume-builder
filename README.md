# 🚀 ATS Resume Builder — AI Powered

Full-stack web application for building ATS-optimized resumes using Groq AI (Llama 3).

## ✨ Features
- 📝 Multi-step Resume Builder (Personal, Experience, Education, Skills, Projects, Certifications)
- 🤖 AI ATS Score Checker — analyzes formatting, keywords, action verbs
- 🎯 Job Description Matcher — match % with missing keywords & suggestions
- ✨ AI Bullet Point Improver — one-click improvement per bullet
- 🧠 AI Summary Generator — professional summary from your data
- 📄 3 Resume Templates (Modern, Classic, Minimal)
- 📥 PDF Export
- 🔐 JWT Authentication

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite) + Tailwind CSS + Recharts + jsPDF
- **Backend:** Node.js + Express.js + MongoDB + Mongoose
- **AI:** Groq API — llama3-70b-8192 (FREE)
- **Auth:** JWT + bcrypt

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB installed locally (or MongoDB Atlas URI)
- Groq API key — free from https://console.groq.com

---

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Edit `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ats-resume-db
JWT_SECRET=your_strong_random_secret_here
GROQ_API_KEY=gsk_your_groq_api_key_here
```

Start backend:
```bash
npm run dev
```

Backend runs on: http://localhost:5000

---

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: http://localhost:5173

---

### 3. MongoDB Setup

**Option A — Local (MongoDB Compass):**
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- Database `ats-resume-db` will be created automatically

**Option B — MongoDB Atlas (for deployment):**
- Create free cluster at https://cloud.mongodb.com
- Replace MONGO_URI in .env with your Atlas connection string

---

## 📁 Project Structure

```
ats-resume-builder/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── resumeController.js
│   │   └── aiController.js
│   ├── middleware/authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Resume.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── resumeRoutes.js
│   │   └── aiRoutes.js
│   ├── services/groqService.js
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── resume/ResumePreview.jsx  (3 templates)
    │   │   └── ui/ProtectedRoute.jsx
    │   ├── hooks/useAuth.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── ResumeBuilder.jsx
    │   │   └── ATSCheck.jsx
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── pdfExport.js
    │   ├── App.jsx
    │   └── main.jsx
    └── .env
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Resumes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/resumes | Get all resumes |
| POST | /api/resumes | Create resume |
| PUT | /api/resumes/:id | Update resume |
| DELETE | /api/resumes/:id | Delete resume |

### AI (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/ai/ats-check/:id | ATS score check |
| POST | /api/ai/job-match/:id | Job description match |
| POST | /api/ai/improve-bullet | Improve bullet point |
| POST | /api/ai/generate-summary | Generate summary |
| POST | /api/ai/parse-pdf | Upload & parse PDF |

---

## 🚀 Deployment

**Frontend → Vercel:**
```bash
cd frontend
npm run build
# Push to GitHub, connect to Vercel
```

**Backend → Render:**
- Push backend to GitHub
- Create new Web Service on Render
- Add environment variables
- Build command: `npm install`
- Start command: `npm start`

**Database → MongoDB Atlas:**
- Create free M0 cluster
- Whitelist all IPs (0.0.0.0/0)
- Update MONGO_URI in Render env vars

---

## 📌 CV Description

**AI-Powered ATS Resume Builder & Job Matcher**
Tech: React.js, Node.js, Express.js, MongoDB, Groq AI (llama3-70b), JWT, Tailwind CSS, jsPDF
- Built full-stack web application for ATS resume optimization using Groq AI (free LLM)
- AI job matcher analyzes resume vs job description and provides match percentage with missing keywords
- Bullet point improver converts weak points into professional ATS-friendly content using LLM
- PDF export with 3 professional resume templates (Modern, Classic, Minimal)
- JWT authentication with bcrypt password hashing

---

Built with ❤️ — Ready for internship applications! 🚀

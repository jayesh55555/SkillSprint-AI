# SkillSprint AI 🚀

![AI-Powered](https://img.shields.io/badge/AI-Powered-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green)
![React](https://img.shields.io/badge/React-18-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

AI-powered learning roadmap generator that creates personalized, week-by-week learning plans for any skill or technology using OpenAI GPT-4o-mini.

---

## 🌟 Features

- **🤖 AI-Powered Mentor** - GPT-4o-mini generates personalized roadmaps with adaptive clarifying questions
- **📊 Progress Tracking** - Visual progress bars, statistics, and timeline views with real-time updates
- **📤 Export & Share** - Download professional PDFs and generate shareable read-only links
- **📚 Roadmap Library** - Manage multiple roadmaps with automatic progress persistence
- **� User Authentication** - Secure JWT-based auth with user-specific data isolation
- **🎨 Modern UI/UX** - Clean, responsive design with Tailwind CSS and smooth animations

---

## 🏗️ Tech Stack

**Backend**
- FastAPI (Python) - Modern web framework
- PostgreSQL - Database
- SQLAlchemy - ORM
- Alembic - Migrations
- OpenAI GPT-4o-mini - AI generation
- ReportLab - PDF generation
- JWT Authentication - python-jose + bcrypt

**Frontend**
- React 18 - UI library
- Vite - Build tool
- Tailwind CSS - Styling
- Axios - HTTP client

---

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- PostgreSQL 14+
- OpenAI API key

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/yourusername/skillsprint-ai.git
cd skillsprint-ai
```

**2. Database Setup**
```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE skillsprint;
\q
```

**3. Backend Setup**
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
copy .env.example .env
# Edit .env with your credentials:
# - DATABASE_URL=postgresql://user:password@localhost:5432/skillsprint
# - OPENAI_API_KEY=your_openai_api_key_here
# - SECRET_KEY=your_secret_key_here (generate with: openssl rand -hex 32)

# Run database migrations
alembic upgrade head

# Start backend server
uvicorn app.main:app --reload --port 8000
```

**4. Frontend Setup**
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**5. Open your browser**
```
http://localhost:3000
```

---

## 📋 API Endpoints

### Public Endpoints
- `GET /` - API information
- `GET /health` - Health check
- `POST /ai/clarify` - Generate clarifying questions
- `GET /share/{public_id}` - View shared roadmap (read-only)

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user info (protected)

### Roadmaps (Protected)
- `GET /roadmaps/` - List user's roadmaps with progress
- `POST /roadmaps/create` - Create roadmap
- `GET /roadmaps/{id}` - Get roadmap details
- `DELETE /roadmaps/{id}` - Delete roadmap
- `POST /ai/generate-roadmap` - Generate AI-powered roadmap
- `GET /roadmaps/{id}/export/pdf` - Export as PDF
- `POST /roadmaps/{id}/share` - Generate share link

### Progress Tracking (Protected)
- `PATCH /weeks/{id}/complete` - Toggle week completion
- `GET /weeks/{id}/status` - Get week status
- `GET /roadmaps/{id}/progress` - Get progress statistics

---

## 🎯 User Flow

1. **Landing Page** → Click "Get Started"
2. **Sign Up/Login** → Create account or login
3. **My Roadmaps** → View library or create new roadmap
4. **Enter Goal** → "I want to learn Data Structures & Algorithms"
5. **Answer Questions** → AI asks 3-5 clarifying questions
6. **Generate** → AI creates personalized roadmap (10-30s)
7. **Track Progress** → Mark weeks complete as you learn
8. **Export/Share** → Download PDF or share with others

---

## 🎓 Example Use Cases

- **DSA & Coding** - Master algorithms for technical interviews
- **Machine Learning** - Build AI models from scratch
- **DevOps & Cloud** - Deploy scalable applications
- **Web Development** - Create modern full-stack apps
- **Mobile Development** - Build iOS & Android apps
- **Cybersecurity** - Learn ethical hacking
- **Data Science** - Analyze and visualize data
- **Game Development** - Create your own games

---

## 📊 Database Schema

```sql
users
├── id (PK)
├── name
├── email (unique)
└── hashed_password

roadmaps
├── id (PK)
├── user_id (FK)
├── goal
├── duration_weeks
├── created_at
└── public_id (unique, for sharing)

weekplans
├── id (PK)
├── roadmap_id (FK)
├── week_number
├── focus_title
├── topics_json (JSON)
├── tasks_json (JSON)
└── target_problems

progress
├── id (PK)
├── weekplan_id (FK)
└── completed (boolean)
```

---

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
```bash
# Set environment variables
DATABASE_URL=your_postgres_url
OPENAI_API_KEY=your_api_key
SECRET_KEY=your_secret_key

# Run migrations
alembic upgrade head

# Start server
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

---

## 📚 Project Structure

```
SkillSprint AI/
├── backend/
│   ├── alembic/          # Database migrations
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── core/         # Security, config, dependencies
│   │   ├── crud/         # Database operations
│   │   ├── models/       # SQLAlchemy models
│   │   ├── schemas/      # Pydantic schemas
│   │   └── services/     # OpenAI, PDF services
│   ├── .env.example      # Environment template
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   └── context/      # Auth context
│   ├── package.json      # Node dependencies
│   └── vite.config.js    # Vite configuration
└── README.md             # This file
```


---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.



---


⭐ Star this repo if you find it helpful!

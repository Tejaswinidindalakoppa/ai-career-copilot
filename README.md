# AI Career Copilot — Placement Readiness Platform

AI Career Copilot is a full-stack career guidance platform for students. Upload a resume, pick a target role, and instantly get a placement readiness score, a skill gap report, a personalized learning roadmap, and a curated list of target companies and interview topics.

The core matching engine is rule-based (not a paid AI API), so the whole platform runs locally with zero API keys and zero recurring cost.

---

## Problem Statement

Moving from academic coursework to industry roles is hard for students. Job descriptions are full of jargon, students don't know which skills they're missing, and automated resume screeners (ATS) often reject qualified candidates over missing keywords. AI Career Copilot acts as a local, private mentor: it parses a resume, scores it against a target role, and produces a prioritized roadmap to close the gap.

---

## Tech Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | React.js (Vite) | UI |
| Styling | Tailwind CSS | Utility-first styling |
| Routing | React Router v6 | Client-side routing |
| HTTP Client | Axios | Talks to the backend API |
| Charts | Recharts | Score visualizations |
| Backend | Spring Boot 3.2 (Java 17) | REST API server |
| Security | Spring Security + JWT | Stateless authentication |
| PDF Parsing | Apache PDFBox | Extracts text from uploaded resumes |
| Database | H2 (in-memory, default) / MySQL (optional, for persistence) | Data storage |

---

## Folder Structure

```
ai-career-copilot/
├── backend/                          Spring Boot (Maven)
│   ├── src/main/java/com/careercopilot/
│   │   ├── controller/                REST endpoints
│   │   ├── dto/                       Data transfer objects
│   │   ├── entity/                    JPA entities (map to DB tables)
│   │   ├── exception/                 Global exception handling
│   │   ├── repository/                Spring Data JPA repositories
│   │   ├── security/                  JWT filters & config
│   │   └── service/                   Business logic (scoring, matching)
│   ├── src/main/resources/
│   │   ├── application.properties     DB connection & JWT config
│   │   └── schema.sql                 H2 auto-run schema + seed data
│   ├── src/test/                      JUnit tests
│   └── pom.xml
├── frontend/                          React (Vite)
│   ├── src/
│   │   ├── pages/                     One file per screen
│   │   ├── App.jsx                    Routes & layout
│   │   ├── api.js                     Axios client (attaches JWT)
│   │   └── main.jsx                   React entry point
│   ├── .env.example
│   └── package.json
├── database/
│   └── schema.sql                     MySQL version (for production use)
├── README.md
└── .gitignore
```

---

## Prerequisites

- Java JDK 17 or higher
- Node.js v18 or v20 (with npm)
- **MySQL is only needed if you want persistent storage.** The default setup uses H2, an in-memory database that requires no installation — data resets each time the backend restarts.

---

## Running the Project (Default: H2, no database install needed)

**1. Start the backend**

```bash
cd backend
mvn spring-boot:run
```

This auto-creates the schema and seeds role/skill data on startup. Runs on `http://localhost:8080`.

> Note: this project ships with a portable Maven under `apache-maven-3.8.8/` at the project root. If you don't have Maven installed globally, run `..\apache-maven-3.8.8\bin\mvn.cmd spring-boot:run` (Windows) instead.

**2. Start the frontend**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` (or whatever port Vite reports — it auto-increments if 5173 is busy).

**3. Try it out**

Register an account, upload a PDF resume, pick a target role, and check the skill gap report and readiness score.

> **Data does not persist across backend restarts** in this default setup. Every restart wipes registered users and uploaded resumes, and re-seeds the roles/skills dictionary fresh. This is expected — see "Switching to MySQL" below if you need persistence.

---

## Switching to MySQL (Optional — for persistent storage)

1. Make sure MySQL 8.x is installed and running locally on port 3306.
2. Run the seed script:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. In `backend/src/main/resources/application.properties`, replace the H2 config with your MySQL connection details (`spring.datasource.url`, `username`, `password`).
4. Restart the backend. Data will now persist across restarts.

---

## Environment Variables & Config

**Frontend** (`frontend/.env`)
- `VITE_API_BASE_URL` — backend API base URL, defaults to `http://localhost:8080/api`

**Backend** (`backend/src/main/resources/application.properties`)
- `spring.datasource.url` / `username` / `password` — database connection
- `jwt.secret` — signing key for authentication tokens
- `jwt.expiration` — token lifetime in milliseconds (default 24 hours)
- `spring.servlet.multipart.max-file-size` — max resume upload size (10MB)

---

## API Reference

| Method | Path | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Create a student account | No |
| POST | `/api/auth/login` | Authenticate, returns JWT | No |
| POST | `/api/resume/upload` | Upload & parse a PDF resume | Yes |
| GET | `/api/resume/{id}` | Fetch a specific resume | Yes |
| GET | `/api/resume/latest` | Fetch the current user's latest resume | Yes |
| POST | `/api/analysis/extract-skills` | Extract skills from resume text | Yes |
| POST | `/api/analysis/gap-report` | Compare skills against target role | Yes |
| POST | `/api/readiness/calculate` | Compute & save readiness score | Yes |
| GET | `/api/readiness/{userId}/history` | Score history for a user | Yes |
| POST | `/api/roadmap/generate` | Generate a learning roadmap | Yes |
| GET | `/api/roadmap/{userId}` | Fetch current roadmap | Yes |
| GET | `/api/recommendations/companies` | Target companies by role | Yes |
| GET | `/api/recommendations/interview-prep` | Interview prep checklist | Yes |

---

## How the Placement Readiness Score Works

Five weighted components, combined into a score out of 100:

```
Overall Score = (Resume Quality × 0.25)
              + (Skills Match × 0.30)
              + (Projects Quality × 0.20)
              + (Interview Prep × 0.15)
              + (Learning Consistency × 0.10)
```

| Component | Weight | What it checks |
|---|---|---|
| Resume Quality | 25% | Presence of standard sections (Education, Experience, Projects, Skills); penalizes very short resumes |
| Skills Match | 30% | Weighted overlap between extracted skills and the target role's required skills — see formula below |
| Projects Quality | 20% | Action verbs ("built," "optimized," "deployed") and GitHub/GitLab links |
| Interview Preparation | 15% | Mentions of LeetCode, HackerRank, Data Structures, Algorithms |
| Learning Consistency | 10% | Mentions of certifications, Coursera, Udemy, bootcamps |

**Skills Match formula:**

```
Skills Match % = (sum of weights of matched skills) / (sum of weights of all required skills) × 100
```

Skills are matched using case-insensitive, word-boundary regex (so "Java" won't accidentally match inside "JavaScript"), with special handling for symbols like `C++` and `C#`.

---

## Known Limitations

- **Keyword matching, not semantic understanding.** A synonym (e.g., "ReactJS" vs "React.js") may be missed. A future version could use embeddings/LLM-based matching instead.
- **Recommendations are static**, curated per role — not personalized or region-aware yet.
- **Scanned/image-based PDFs won't parse.** Text extraction requires a real text layer in the PDF.
- **Default setup doesn't persist data** across backend restarts (see MySQL section above to fix this).

---

## Future Enhancements

- AI Mock Interview Assistant
- Voice-Based Interview Evaluation
- LinkedIn Profile Optimizer
- Cover Letter Generator
- Daily Coding Challenge Generator
- Placement Prediction Model
- AI Career Mentor Chatbot
- Recruiter Dashboard
- Learning Platform Integration (Udemy/Coursera)
- Personalized Weekly Coaching

---

## License

MIT License.
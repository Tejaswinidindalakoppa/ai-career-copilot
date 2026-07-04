# AI Career Copilot — Placement Readiness Platform

AI Career Copilot is a full-stack, offline-ready career guidance and placement readiness platform designed for students. By uploading a PDF resume and selecting a target career path, students receive an instantly calculated Placement Readiness Score, a detailed skills gap report, a chronological roadmap of learning milestones with suggested resource types, and a tailored checklist of target companies and interview topics. Built with a rule-based matching engine, the platform requires no external AI APIs, making it completely private, offline-accessible, and highly cost-effective.

---

## Problem Statement

Transitioning from academic course work to industrial software roles is a major challenge for university students. Job descriptions are often filled with industry jargon, and students struggle to identify which skills they lack or how to structure their preparation. Furthermore, automated resume scanning tools (ATS) frequently reject qualified candidates simply due to keyword omissions. AI Career Copilot resolves these issues by acting as a localized mentor: it parses resumes to identify qualification gaps, provides category-wise readiness scorecards, and maps out a prioritized timeline checklist to help students build the exact skills required for placement success.

---

## Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | High-performance user interface builder |
| **Styling** | Tailwind CSS | Sleek, modern utility-first CSS styling |
| **Routing** | React Router (v6) | Declarative client-side routing |
| **HTTP Client** | Axios | Backend REST API integration |
| **Data Visuals**| Recharts | Premium animated score breakdowns |
| **Backend** | Spring Boot (3.2.x) | Core enterprise service container (Java 17) |
| **Security** | Spring Security + JWT | Stateless session authorization filter |
| **PDF Parsing** | Apache PDFBox | Server-side text extraction from uploaded resumes |
| **Database** | MySQL (8.0+) | Persistent relational storage |

---

## Folder Structure

```text
ai-career-copilot/
├── backend/                  (Spring Boot Maven Backend)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/careercopilot/
│   │   │   │   ├── controller/     (REST Endpoints)
│   │   │   │   ├── dto/            (Data Transfer Objects)
│   │   │   │   ├── entity/         (JPA Databases Entities)
│   │   │   │   ├── exception/      (Global Exception Advisers)
│   │   │   │   ├── repository/     (Data JPA Repositories)
│   │   │   │   ├── security/       (JWT Filters & Configs)
│   │   │   │   └── service/        (Business Scoring Services)
│   │   │   └── resources/
│   │   │       └── application.properties (Database & Secret Configs)
│   │   └── test/                   (JUnit Unit Tests)
│   └── pom.xml                     (Maven Project Manifest)
├── frontend/                 (React.js Vite Frontend)
│   ├── src/
│   │   ├── pages/                  (Dashboard, Upload, Report Pages)
│   │   ├── App.jsx                 (Routes & Layouts Shell)
│   │   ├── api.js                  (Axios JWT Client helper)
│   │   ├── index.css               (CSS & Tailwind Directives)
│   │   └── main.jsx                (React Mounter)
│   ├── tailwind.config.js          (Styling configuration rules)
│   ├── postcss.config.js           (CSS compilation settings)
│   ├── .env.example                (Environment template)
│   └── package.json                (NPM Manifest)
├── database/
│   └── schema.sql                  (MySQL Schema & Seed Script)
├── README.md                 (Project Documentation)
└── .gitignore                (Version control exclusions)
```

---

## Prerequisites

To run this project locally, ensure you have the following installed:
- **Java JDK 17** (or higher)
- **Node.js (v18.x or v20.x)** (with npm)
- **MySQL Server (v8.x)** (running locally on port 3306)

---

## Step-by-Step Setup Instructions

### 1. Database Configuration
1. Open your MySQL client (Command Line, Workbench, or DBeaver).
2. Execute the schema script located at `database/schema.sql`. This will:
   - Create the `career_copilot` database.
   - Set up all required tables.
   - Seed the target roles and skills dictionary with realistic weights.
   ```bash
   mysql -u root -p < database/schema.sql
   ```

### 2. Backend Server Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Check `src/main/resources/application.properties` and verify the MySQL connection settings (`spring.datasource.username` and `spring.datasource.password`).
3. Compile the code and run the Spring Boot server:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start and listen for requests on `http://localhost:8080`.

### 3. Frontend Web Setup
1. Open a new terminal window and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Copy the environment variables template and verify the base URL configuration:
   ```bash
   copy .env.example .env
   ```
3. Install the node modules:
   ```bash
   npm install
   ```
4. Start the Vite hot-reloading development server:
   ```bash
   npm run dev
   ```
   The application will boot and open on `http://localhost:5173`. Open this URL in your web browser.

---

## Environment Variable / Config Explanation

### Frontend Config (`frontend/.env`)
- `VITE_API_BASE_URL`: The URL where the frontend contacts the backend API. Set to `http://localhost:8080/api` by default.

### Backend Config (`backend/src/main/resources/application.properties`)
- `spring.datasource.url`: The JDBC connection string for MySQL.
- `spring.datasource.username` / `password`: MySQL server credentials.
- `jwt.secret`: A 256-bit signing key used by the application to generate and verify JWTs.
- `jwt.expiration`: Expiration time for tokens in milliseconds (default is 24 hours).
- `spring.servlet.multipart.max-file-size`: Maximum file upload threshold (10MB).

---

## API Endpoint Reference

| Method | Path | Description | Authentication Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Create a new student account | No |
| **POST** | `/api/auth/login` | Authenticate credentials & return JWT | No |
| **POST** | `/api/resume/upload` | Upload PDF, parse text, and store raw text | Yes |
| **GET** | `/api/resume/{id}` | Retrieve individual resume record | Yes |
| **GET** | `/api/resume/latest` | Retrieve the latest resume for active user | Yes |
| **POST** | `/api/analysis/extract-skills` | Match resume text against role skills dictionary | Yes |
| **POST** | `/api/analysis/gap-report` | Calculate matched vs missing skills details | Yes |
| **POST** | `/api/readiness/calculate` | Compute and persist score breakdowns | Yes |
| **GET** | `/api/readiness/{userId}/history` | Retrieve historical readiness logs | Yes |
| **POST** | `/api/roadmap/generate` | Generate milestone roadmaps based on gaps | Yes |
| **GET** | `/api/roadmap/{userId}` | Retrieve active roadmap details | Yes |
| **GET** | `/api/recommendations/companies` | Fetch target companies matching tier rules | Yes |
| **GET** | `/api/recommendations/interview-prep` | Fetch interview checklist topics | Yes |

---

## Placement Readiness Score Calculation

The Placement Readiness Score is computed out of 100 points, using the following weighted components:

$$\text{Overall Score} = (\text{Resume Quality} \times 0.25) + (\text{Skills Match} \times 0.30) + (\text{Projects Quality} \times 0.20) + (\text{Interview Prep} \times 0.15) + (\text{Learning Consistency} \times 0.10)$$

### 1. Resume Quality (25% Weight)
Determined by text analysis scanners. Scans for core resume sections (Education, Experience, Projects, Skills) and checks formatting thresholds.

### 2. Skills Match (30% Weight)
A weighted percentage derived by intersecting the student's extracted skills with the requirements configured for the target role:

$$\text{Skills Match Score} = \frac{\sum \text{Weights of Matched Skills}}{\sum \text{Weights of All Required Role Skills}} \times 100$$

### 3. Projects Quality (20% Weight)
Looks for evidence of project creation, deployment links (e.g. GitHub/GitLab), and evaluates project description impact using action verb frequency.

### 4. Interview Preparation (15% Weight)
Derived by checking for keywords related to competitive programming (LeetCode, HackerRank), knowledge of data structures & algorithms (DSA), and overall skill coverage.

### 5. Learning Consistency (10% Weight)
Scans for continuing education terms such as courses, certifications (Coursera, Udemy), Bootcamps, and training programs.

---

## Screenshots

Below are mockup placeholders representing the finished interface flows:

### 1. Hero Landing Page
![screenshot](./screenshots/landing.png)

### 2. Student Dashboard & Circular Progress
![screenshot](./screenshots/dashboard.png)

### 3. Skill Gap Badges & Match Percentage
![screenshot](./screenshots/gap_report.png)

### 4. Category Score Breakdown
![screenshot](./screenshots/scorecard.png)

### 5. Interactive Roadmap Milestones Timeline
![screenshot](./screenshots/roadmap.png)

---

## Future Enhancements
- **AI Mock Interview Assistant:** Interactive text/audio interface simulating role technical rounds.
- **Voice-Based Interview Evaluation:** Real-time analysis of student voice pitch and response clarity.
- **LinkedIn Profile Optimizer:** Scans public profiles and suggests structural improvements.
- **Cover Letter Generator:** Context-aware, role-customized letter builder based on resume history.
- **Daily Coding Challenge Generator:** Micro-coding challenges tailored to the student's missing skills.
- **Placement Prediction Model:** Machine learning predictor matching student profiles against historic hiring trends.
- **AI Career Mentor Chatbot:** Conversational virtual mentor addressing career doubts.
- **Recruiter Dashboard:** Allows company scouts to filter students based on readiness indexes.
- **Learning Platform Integration:** Connects milestone timelines directly to specific courses on Udemy/Coursera.
- **Personalized Weekly Coaching:** Automates emails recommending weekly focus areas.

---

## Known Limitations
- **Rule-based Keyword Matching:** Uses case-insensitive word checks which may omit synonyms (can be resolved in future versions using semantic LLM embeddings).
- **Static Recommendations:** Target companies and prep check lists are curated per role and do not dynamically scale based on local region.
- **Parsed Text Constraints:** Relies on clear PDF text structures (scanned image PDFs will not extract raw characters correctly).

---

## License

This project is licensed under the [MIT License](LICENSE).

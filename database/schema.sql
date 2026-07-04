-- AI Career Copilot Database Schema

CREATE DATABASE IF NOT EXISTS career_copilot;
USE career_copilot;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Resumes Table
CREATE TABLE IF NOT EXISTS resumes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    raw_text LONGTEXT NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_resumes_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Roles Table
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(255) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Role Skills Table
CREATE TABLE IF NOT EXISTS role_skills (
    role_id BIGINT NOT NULL,
    skill_name VARCHAR(255) NOT NULL,
    weight INT NOT NULL,
    PRIMARY KEY (role_id, skill_name),
    CONSTRAINT fk_role_skills_role FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Student Skills Table
CREATE TABLE IF NOT EXISTS student_skills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    resume_id BIGINT NOT NULL,
    skill_name VARCHAR(255) NOT NULL,
    proficiency_source VARCHAR(50) NOT NULL,
    CONSTRAINT fk_student_skills_resume FOREIGN KEY (resume_id) REFERENCES resumes (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Readiness Scores Table
CREATE TABLE IF NOT EXISTS readiness_scores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    resume_score INT NOT NULL,
    skills_score INT NOT NULL,
    projects_score INT NOT NULL,
    interview_score INT NOT NULL,
    consistency_score INT NOT NULL,
    overall_score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_readiness_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_readiness_role FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Roadmaps Table
CREATE TABLE IF NOT EXISTS roadmaps (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    roadmap_json LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_roadmaps_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_roadmaps_role FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Roles
INSERT INTO roles (id, role_name) VALUES 
(1, 'Software Engineer'),
(2, 'Full Stack Developer'),
(3, 'AI Engineer'),
(4, 'Data Analyst')
ON DUPLICATE KEY UPDATE role_name=VALUES(role_name);

-- Seed Role Skills (Software Engineer)
INSERT INTO role_skills (role_id, skill_name, weight) VALUES
(1, 'Java', 90),
(1, 'Python', 80),
(1, 'C++', 80),
(1, 'Data Structures', 95),
(1, 'Algorithms', 95),
(1, 'System Design', 85),
(1, 'Git', 75),
(1, 'Linux', 70),
(1, 'SQL', 75),
(1, 'Docker', 70),
(1, 'Unit Testing', 80),
(1, 'CI/CD', 75),
(1, 'Object-Oriented Design', 90),
(1, 'Agile', 60),
(1, 'Multithreading', 80),
(1, 'REST APIs', 85),
(1, 'JSON', 65),
(1, 'Maven', 70)
ON DUPLICATE KEY UPDATE weight=VALUES(weight);

-- Seed Role Skills (Full Stack Developer)
INSERT INTO role_skills (role_id, skill_name, weight) VALUES
(2, 'JavaScript', 95),
(2, 'React', 95),
(2, 'Node.js', 90),
(2, 'HTML5', 80),
(2, 'CSS3', 80),
(2, 'Express', 85),
(2, 'Spring Boot', 80),
(2, 'MySQL', 85),
(2, 'MongoDB', 80),
(2, 'TypeScript', 85),
(2, 'RESTful APIs', 90),
(2, 'Git', 75),
(2, 'Docker', 70),
(2, 'Redux', 80),
(2, 'Tailwind CSS', 80),
(2, 'AWS', 75),
(2, 'Next.js', 80),
(2, 'WebSockets', 75),
(2, 'JWT', 85)
ON DUPLICATE KEY UPDATE weight=VALUES(weight);

-- Seed Role Skills (AI Engineer)
INSERT INTO role_skills (role_id, skill_name, weight) VALUES
(3, 'Python', 95),
(3, 'Machine Learning', 95),
(3, 'Deep Learning', 95),
(3, 'TensorFlow', 90),
(3, 'PyTorch', 95),
(3, 'Natural Language Processing', 85),
(3, 'Computer Vision', 85),
(3, 'Pandas', 90),
(3, 'NumPy', 90),
(3, 'Scikit-Learn', 90),
(3, 'SQL', 75),
(3, 'Git', 70),
(3, 'Docker', 75),
(3, 'MLOps', 80),
(3, 'Hugging Face', 85),
(3, 'Transformers', 90),
(3, 'Generative AI', 90),
(3, 'Prompt Engineering', 80),
(3, 'Keras', 80)
ON DUPLICATE KEY UPDATE weight=VALUES(weight);

-- Seed Role Skills (Data Analyst)
INSERT INTO role_skills (role_id, skill_name, weight) VALUES
(4, 'SQL', 95),
(4, 'Excel', 85),
(4, 'Python', 90),
(4, 'Pandas', 90),
(4, 'NumPy', 80),
(4, 'Tableau', 90),
(4, 'Power BI', 85),
(4, 'Statistics', 95),
(4, 'Data Visualization', 90),
(4, 'Data Cleaning', 95),
(4, 'R', 70),
(4, 'Matplotlib', 80),
(4, 'Seaborn', 80),
(4, 'ETL', 85),
(4, 'Data Warehousing', 80),
(4, 'Git', 65),
(4, 'A/B Testing', 85),
(4, 'Excel VBA', 70),
(4, 'Business Intelligence', 85)
ON DUPLICATE KEY UPDATE weight=VALUES(weight);

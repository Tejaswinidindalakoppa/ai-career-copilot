package com.careercopilot.service;

import com.careercopilot.dto.AnalysisDto.GapReportResponse;
import com.careercopilot.dto.RoadmapDto.MilestoneDto;
import com.careercopilot.dto.RoadmapDto.RoadmapResponse;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.Roadmap;
import com.careercopilot.entity.User;
import com.careercopilot.repository.RoadmapRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class RoadmapService {

    private final RoadmapRepository roadmapRepository;
    private final SkillAnalysisService skillAnalysisService;
    private final ObjectMapper objectMapper;

    public RoadmapService(RoadmapRepository roadmapRepository, SkillAnalysisService skillAnalysisService, ObjectMapper objectMapper) {
        this.roadmapRepository = roadmapRepository;
        this.skillAnalysisService = skillAnalysisService;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public RoadmapResponse generateAndSaveRoadmap(User user, Resume resume, Role role) {
        GapReportResponse gapReport = skillAnalysisService.calculateGapReport(resume, role);
        List<String> missingSkills = gapReport.getMissingSkills();

        List<MilestoneDto> milestones = new ArrayList<>();

        if (missingSkills.isEmpty()) {
            // Student has met all requirements! Add advanced booster milestones.
            milestones.add(new MilestoneDto("System Design & Scalability Architecture", "Book / Advanced Video Guides (ByteByteGo)", 4));
            milestones.add(new MilestoneDto("Advanced Open Source Contributions", "GitHub Repositories / Collaboration", 3));
            milestones.add(new MilestoneDto("Production-level Deployment & Cloud Architecture (AWS/GCP)", "Hands-on Workshop", 3));
        } else {
            // Map missing skills to milestone definitions
            for (String skill : missingSkills) {
                milestones.add(createMilestoneForSkill(skill));
            }

            // Sort milestones logically: Foundations (Language/DSA) -> Frameworks -> Tools/Deployment
            milestones.sort(Comparator.comparingInt(m -> getSkillCategoryPriority(m.getTopic())));
        }

        // Serialize milestones to JSON
        String roadmapJson;
        try {
            roadmapJson = objectMapper.writeValueAsString(milestones);
        } catch (IOException e) {
            throw new RuntimeException("Failed to serialize roadmap milestones to JSON", e);
        }

        // Check if there is an existing roadmap for this user and role, and delete/overwrite
        Optional<Roadmap> existing = roadmapRepository.findTopByUserIdAndRoleIdOrderByCreatedAtDesc(user.getId(), role.getId());
        Roadmap roadmap;
        if (existing.isPresent()) {
            roadmap = existing.get();
            roadmap.setRoadmapJson(roadmapJson);
        } else {
            roadmap = new Roadmap(user, role, roadmapJson);
        }

        Roadmap saved = roadmapRepository.save(roadmap);

        return new RoadmapResponse(saved.getId(), user.getId(), role.getId(), role.getRoleName(), milestones);
    }

    @Transactional(readOnly = true)
    public Optional<RoadmapResponse> getLatestRoadmap(Long userId) {
        return roadmapRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .map(this::mapToResponse);
    }

    private RoadmapResponse mapToResponse(Roadmap roadmap) {
        List<MilestoneDto> milestones;
        try {
            milestones = objectMapper.readValue(roadmap.getRoadmapJson(), new TypeReference<List<MilestoneDto>>() {});
        } catch (IOException e) {
            milestones = Collections.emptyList();
        }

        return new RoadmapResponse(
                roadmap.getId(),
                roadmap.getUser().getId(),
                roadmap.getRole().getId(),
                roadmap.getRole().getRoleName(),
                milestones
        );
    }

    private MilestoneDto createMilestoneForSkill(String skill) {
        String cleanSkill = skill.trim().toLowerCase();

        switch (cleanSkill) {
            // Programming Languages
            case "java":
                return new MilestoneDto("Java OOP & Multithreading basics", "MOOC Java course / Java documentation", 3);
            case "python":
                return new MilestoneDto("Python Programming & Scripting Essentials", "Python for Everybody (Coursera) / Official Docs", 2);
            case "c++":
                return new MilestoneDto("C++ Language & Memory Management", "LearnCpp.com / Video Series", 3);
            case "javascript":
                return new MilestoneDto("Modern JavaScript (ES6+)", "MDN Web Docs / JavaScript30", 2);
            case "typescript":
                return new MilestoneDto("TypeScript Types & OOP", "TypeScript Handbook / LearnTypeScript", 2);

            // Core CS
            case "data structures":
                return new MilestoneDto("Basic Data Structures (Arrays, Lists, Stacks, Trees)", "LeetCode Explore Card / Visualgo", 3);
            case "algorithms":
                return new MilestoneDto("Sorting, Searching, and Dynamic Programming", "Algorithms Specialization (Coursera)", 3);
            case "system design":
                return new MilestoneDto("System Design Principles & Scalability", "Designing Data-Intensive Applications Book / ByteByteGo", 4);
            case "statistics":
                return new MilestoneDto("Probability & Inferential Statistics", "Khan Academy / Statistics 101", 3);

            // Frameworks
            case "spring boot":
                return new MilestoneDto("Spring Boot REST APIs & JPA Integration", "Spring Guides / Baeldung spring tutorials", 4);
            case "react":
                return new MilestoneDto("React Functional Components & Hooks", "Official React.dev Docs / Scrimba React Course", 3);
            case "node.js":
            case "express":
                return new MilestoneDto("Backend Development with Node.js & Express", "The Complete Node.js Developer Course", 3);
            case "next.js":
                return new MilestoneDto("Server-Side Rendering & App Router in Next.js", "Next.js Learn Dashboard", 3);

            // Databases
            case "sql":
            case "mysql":
                return new MilestoneDto("Relational Database & SQL Queries", "SQLBolt / Mode Analytics SQL tutorial", 2);
            case "mongodb":
                return new MilestoneDto("NoSQL Databases & MongoDB Basics", "MongoDB University Basics Course", 2);

            // AI / ML
            case "machine learning":
                return new MilestoneDto("Supervised and Unsupervised Learning Models", "ML Specialization by Andrew Ng (Coursera)", 5);
            case "deep learning":
                return new MilestoneDto("Neural Networks & Optimization", "Deep Learning Specialization (deeplearning.ai)", 5);
            case "tensorflow":
            case "pytorch":
                return new MilestoneDto("Model building with PyTorch & TensorFlow", "PyTorch official tutorials / YouTube walk-throughs", 3);
            case "natural language processing":
                return new MilestoneDto("Text processing & Language Modeling (NLP)", "Hugging Face NLP Course", 3);
            case "computer vision":
                return new MilestoneDto("Image Classification & CNNs", "CS231n: Deep Learning for Computer Vision", 4);
            case "pandas":
            case "numpy":
                return new MilestoneDto("Data manipulation & Numerical Analysis", "Kaggle Pandas Micro-course", 2);
            case "scikit-learn":
                return new MilestoneDto("Machine learning workflows in Scikit-Learn", "Scikit-Learn user guide & tutorials", 2);
            case "generative ai":
            case "prompt engineering":
            case "transformers":
                return new MilestoneDto("Large Language Models & Generative AI Architectures", "DeepLearning.AI Short Courses / Hugging Face Transformers", 3);

            // Tools & CI/CD
            case "git":
                return new MilestoneDto("Version Control with Git & GitHub branching models", "Git Immersion / Learn Git Branching", 1);
            case "docker":
                return new MilestoneDto("Docker Containerization of apps", "Docker Curriculum / Docker Labs", 2);
            case "ci/cd":
                return new MilestoneDto("CI/CD pipelines with GitHub Actions / Jenkins", "GitHub Actions Learning Lab", 2);
            case "mlops":
                return new MilestoneDto("Machine Learning Model Deployment & Pipelines", "Made With ML MLOps course", 3);
            case "unit testing":
                return new MilestoneDto("Unit Testing (JUnit / Jest) & Mocking", "Practical Testing courses / Mockito tutorials", 2);
            case "tableau":
            case "power bi":
                return new MilestoneDto("Data Visualization & Business Intelligence Dashboards", "Tableau/Power BI Training Library", 2);
            case "etl":
            case "data warehousing":
                return new MilestoneDto("Data Engineering Pipelines & Warehousing concepts", "Data Camp ETL fundamentals", 3);

            default:
                return new MilestoneDto("Mastering " + skill + " concepts", "Online Documentation, Tutorials & Lab Exercises", 2);
        }
    }

    private int getSkillCategoryPriority(String topic) {
        String lower = topic.toLowerCase();

        // 1: Foundations (Languages, CS Core)
        if (lower.contains("java") || lower.contains("python") || lower.contains("c++") || lower.contains("javascript") || lower.contains("typescript")
                || lower.contains("data structures") || lower.contains("algorithms") || lower.contains("statistics") || lower.contains("probability")) {
            return 1;
        }

        // 2: Frameworks, Core Libraries, Databases
        if (lower.contains("spring") || lower.contains("react") || lower.contains("node") || lower.contains("express") || lower.contains("next")
                || lower.contains("sql") || lower.contains("database") || lower.contains("mongodb") || lower.contains("pandas") || lower.contains("numpy")
                || lower.contains("scikit") || lower.contains("tensorflow") || lower.contains("pytorch") || lower.contains("neural") || lower.contains("classification")) {
            return 2;
        }

        // 3: Tools, CI/CD, Cloud, Advanced
        return 3;
    }
}

package com.careercopilot.service;

import com.careercopilot.dto.AnalysisDto.GapReportResponse;
import com.careercopilot.entity.ReadinessScore;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.User;
import com.careercopilot.repository.ReadinessScoreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ReadinessService {

    private final ReadinessScoreRepository readinessScoreRepository;
    private final SkillAnalysisService skillAnalysisService;

    public ReadinessService(ReadinessScoreRepository readinessScoreRepository, SkillAnalysisService skillAnalysisService) {
        this.readinessScoreRepository = readinessScoreRepository;
        this.skillAnalysisService = skillAnalysisService;
    }

    @Transactional
    public ReadinessScore calculateAndSaveScore(User user, Resume resume, Role role) {
        // 1. Skills Match Score (30% weight)
        GapReportResponse gapReport = skillAnalysisService.calculateGapReport(resume, role);
        int skillsScore = (int) Math.round(gapReport.getMatchPercentage());

        // 2. Resume Quality Score (25% weight)
        int resumeScore = calculateResumeQualityScore(resume.getRawText());

        // 3. Projects Quality Score (20% weight)
        int projectsScore = calculateProjectsQualityScore(resume.getRawText());

        // 4. Interview Prep Score (15% weight)
        int interviewScore = calculateInterviewPrepScore(resume.getRawText(), skillsScore);

        // 5. Learning Consistency Score (10% weight)
        int consistencyScore = calculateLearningConsistencyScore(resume.getRawText());

        // Calculate weighted overall score
        double weightedOverall = (resumeScore * 0.25) +
                                 (skillsScore * 0.30) +
                                 (projectsScore * 0.20) +
                                 (interviewScore * 0.15) +
                                 (consistencyScore * 0.10);

        int overallScore = (int) Math.round(weightedOverall);

        ReadinessScore readinessScore = new ReadinessScore(
                user,
                role,
                resumeScore,
                skillsScore,
                projectsScore,
                interviewScore,
                consistencyScore,
                overallScore
        );

        return readinessScoreRepository.save(readinessScore);
    }

    @Transactional(readOnly = true)
    public List<ReadinessScore> getScoreHistory(Long userId) {
        return readinessScoreRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Transactional(readOnly = true)
    public Optional<ReadinessScore> getLatestScore(Long userId) {
        return readinessScoreRepository.findTopByUserIdOrderByCreatedAtDesc(userId);
    }

    // --- Private Parsing Scanners ---

    private int calculateResumeQualityScore(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        String lower = text.toLowerCase();
        int score = 0;

        // Check for sections (25 points each)
        if (lower.contains("education") || lower.contains("academic") || lower.contains("university") || lower.contains("college")) {
            score += 25;
        }
        if (lower.contains("experience") || lower.contains("work") || lower.contains("employment") || lower.contains("intern")) {
            score += 25;
        }
        if (lower.contains("project") || lower.contains("projects")) {
            score += 25;
        }
        if (lower.contains("skill") || lower.contains("skills") || lower.contains("technologies") || lower.contains("tools")) {
            score += 25;
        }

        // Adjust based on total word counts (penalize if extremely short or long)
        String[] words = lower.split("\\s+");
        if (words.length < 100) {
            score = Math.max(0, score - 30);
        } else if (words.length > 2000) {
            score = Math.max(0, score - 15);
        }

        return score;
    }

    private int calculateProjectsQualityScore(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        String lower = text.toLowerCase();
        int score = 50; // base score for having projects mentioned

        // Look for repository links or URLs
        if (lower.contains("github.com") || lower.contains("gitlab.com") || lower.contains("bitbucket.org")) {
            score += 25;
        } else if (lower.contains("http://") || lower.contains("https://") || lower.contains("www.")) {
            score += 15;
        }

        // Look for project actions and impact verbs
        int verbCount = 0;
        String[] actionVerbs = {"deployed", "built", "implemented", "designed", "created", "integrated", "optimized", "developed"};
        for (String verb : actionVerbs) {
            if (lower.contains(verb)) {
                verbCount++;
            }
        }
        score += Math.min(25, verbCount * 4);

        return Math.min(100, score);
    }

    private int calculateInterviewPrepScore(String text, int skillsScore) {
        if (text == null || text.trim().isEmpty()) return 0;
        String lower = text.toLowerCase();
        int score = 40; // base score

        // Look for problem solving / coding indicators
        if (lower.contains("leetcode") || lower.contains("hackerrank") || lower.contains("codeforces") || lower.contains("competitive programming")) {
            score += 20;
        }
        if (lower.contains("data structures") || lower.contains("algorithms") || lower.contains("dsa")) {
            score += 20;
        }

        // Scaled by skills match: having more skills increases interview readiness
        double skillsBonus = skillsScore * 0.2; // max 20 points
        score += (int) Math.round(skillsBonus);

        return Math.min(100, score);
    }

    private int calculateLearningConsistencyScore(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        String lower = text.toLowerCase();
        int score = 60; // default base consistency

        // Look for training/education updates
        int certCount = 0;
        String[] certTerms = {"certification", "certified", "udemy", "coursera", "edx", "bootcamp", "training", "nptel"};
        for (String term : certTerms) {
            if (lower.contains(term)) {
                certCount++;
            }
        }
        score += Math.min(40, certCount * 10);

        return Math.min(100, score);
    }
}

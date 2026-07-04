package com.careercopilot.service;

import com.careercopilot.dto.AnalysisDto.GapReportResponse;
import com.careercopilot.entity.ReadinessScore;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.User;
import com.careercopilot.repository.ReadinessScoreRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class ReadinessServiceTest {

    @Mock
    private ReadinessScoreRepository readinessScoreRepository;

    @Mock
    private SkillAnalysisService skillAnalysisService;

    @InjectMocks
    private ReadinessService readinessService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCalculateAndSaveScore() {
        // Arrange
        User user = new User("John Doe", "john@example.com", "password");
        user.setId(1L);

        Resume resume = new Resume(user, "resume.pdf", 
            "Education: Bachelor of Science in Computer Science from State University. Graduated with Honors. " +
            "Relevant coursework: Data Structures, Algorithms, Software Engineering, Database Systems. " +
            "Experience: Software Development Intern at Tech Solutions. Worked on building responsive web applications using React.js and Node.js. " +
            "Integrated REST APIs and optimized database queries. " +
            "Projects: Personal portfolio website built and deployed on GitHub pages. Developed an e-commerce platform using Spring Boot and MySQL databases. Source code accessible on github.com. " +
            "Skills: Java, Python, C++, SQL, Git, Docker, HTML5, CSS3, JavaScript. " +
            "Certifications: Certified Java Developer, Coursera Machine Learning Specialization. " +
            "Interview Prep: Solved 200+ problems on LeetCode focusing on data structures and algorithms.");
        resume.setId(10L);

        Role role = new Role("Software Engineer");
        role.setId(2L);

        GapReportResponse gapReport = new GapReportResponse(
                Arrays.asList("Java", "Python"),
                Arrays.asList("Docker", "C++"),
                50.0 // 50% match
        );

        when(skillAnalysisService.calculateGapReport(resume, role)).thenReturn(gapReport);
        when(readinessScoreRepository.save(any(ReadinessScore.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        ReadinessScore result = readinessService.calculateAndSaveScore(user, resume, role);

        // Assert
        assertNotNull(result);
        assertEquals(user, result.getUser());
        assertEquals(role, result.getRole());
        assertEquals(50, result.getSkillsScore()); // matched 50.0% -> 50 points

        // Expected Scores based on resume text:
        // Skills: 50 * 0.3 = 15.0
        // Resume Quality (contains education, experience, project, skills, 100+ words) -> 100 points * 0.25 = 25.0
        // Projects Quality (contains github.com, verbs: built, deployed, developed, optimized, integrated -> 50 + 25 + 20 = 95 points * 0.2 = 19.0)
        // Interview Prep (contains leetcode, data structures -> 40 + 20 + 20 + 50*0.2 = 90 points * 0.15 = 13.5)
        // Learning Consistency (contains certification, certified, coursera -> 60 + 30 = 90 points * 0.1 = 9.0)
        // Sum = 15.0 + 25.0 + 19.0 + 13.5 + 9.0 = 81.5 -> rounded to 82
        
        int overall = result.getOverallScore();
        assertTrue(overall >= 0 && overall <= 100);
        assertEquals(82, overall);
    }
}

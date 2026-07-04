package com.careercopilot.service;

import com.careercopilot.dto.AnalysisDto.GapReportResponse;
import com.careercopilot.entity.*;
import com.careercopilot.repository.RoleSkillRepository;
import com.careercopilot.repository.StudentSkillRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

public class SkillAnalysisServiceTest {

    @Mock
    private RoleSkillRepository roleSkillRepository;

    @Mock
    private StudentSkillRepository studentSkillRepository;

    @InjectMocks
    private SkillAnalysisService skillAnalysisService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testContainsSkill() {
        assertTrue(skillAnalysisService.containsSkill("Proficient in Java and Python", "Java"));
        assertTrue(skillAnalysisService.containsSkill("Knowledge of C++ programming", "C++"));
        assertTrue(skillAnalysisService.containsSkill("We use modern JavaScript", "JavaScript"));
        assertFalse(skillAnalysisService.containsSkill("Writing pythonic scripts", "Java")); // pythonic does not match java
        assertFalse(skillAnalysisService.containsSkill("Knowledge of Javascript", "Java")); // word boundaries
    }

    @Test
    public void testCalculateGapReport() {
        // Arrange
        User user = new User("John Doe", "john@example.com", "password");
        Resume resume = new Resume(user, "resume.pdf", "text");
        resume.setId(10L);

        Role role = new Role("Software Engineer");
        role.setId(1L);

        // Required skills: Java (weight 90), Python (weight 80), Docker (weight 50)
        List<RoleSkill> requiredSkills = Arrays.asList(
                new RoleSkill(1L, "Java", 90),
                new RoleSkill(1L, "Python", 80),
                new RoleSkill(1L, "Docker", 50)
        );

        // Student has: Java
        List<StudentSkill> studentSkills = Arrays.asList(
                new StudentSkill(resume, "Java", "EXTRACTED")
        );

        when(studentSkillRepository.findByResumeId(10L)).thenReturn(studentSkills);
        when(roleSkillRepository.findByRoleId(1L)).thenReturn(requiredSkills);

        // Act
        GapReportResponse response = skillAnalysisService.calculateGapReport(resume, role);

        // Assert
        assertNotNull(response);
        assertEquals(1, response.getMatchedSkills().size());
        assertTrue(response.getMatchedSkills().contains("Java"));
        assertEquals(2, response.getMissingSkills().size());
        assertTrue(response.getMissingSkills().contains("Python"));
        assertTrue(response.getMissingSkills().contains("Docker"));

        // Match Percentage: Java (90) / (Java + Python + Docker = 90 + 80 + 50 = 220) = 90/220 = 40.9%
        assertEquals(40.9, response.getMatchPercentage());
    }
}

package com.careercopilot.service;

import com.careercopilot.dto.AnalysisDto.GapReportResponse;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.RoleSkill;
import com.careercopilot.entity.StudentSkill;
import com.careercopilot.repository.RoleSkillRepository;
import com.careercopilot.repository.StudentSkillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class SkillAnalysisService {

    private final RoleSkillRepository roleSkillRepository;
    private final StudentSkillRepository studentSkillRepository;

    public SkillAnalysisService(RoleSkillRepository roleSkillRepository, StudentSkillRepository studentSkillRepository) {
        this.roleSkillRepository = roleSkillRepository;
        this.studentSkillRepository = studentSkillRepository;
    }

    @Transactional
    public List<String> extractSkills(Resume resume) {
        // Fetch all distinct skill names configured in the roles database
        List<String> dictionary = roleSkillRepository.findAll().stream()
                .map(RoleSkill::getSkillName)
                .distinct()
                .collect(Collectors.toList());

        String rawText = resume.getRawText();
        List<String> matched = new ArrayList<>();

        for (String skill : dictionary) {
            if (containsSkill(rawText, skill)) {
                matched.add(skill);
            }
        }

        // Clean up previous extractions for this resume
        studentSkillRepository.deleteByResumeId(resume.getId());

        // Save extracted skills
        List<StudentSkill> studentSkills = matched.stream()
                .map(skillName -> new StudentSkill(resume, skillName, "EXTRACTED"))
                .collect(Collectors.toList());
        studentSkillRepository.saveAll(studentSkills);

        return matched;
    }

    @Transactional(readOnly = true)
    public GapReportResponse calculateGapReport(Resume resume, Role role) {
        // Get extracted skills for the resume
        List<StudentSkill> studentSkills = studentSkillRepository.findByResumeId(resume.getId());
        if (studentSkills.isEmpty()) {
            // Fallback: If skills haven't been extracted/persisted, extract them now
            List<String> extracted = extractSkills(resume);
            studentSkills = extracted.stream()
                    .map(name -> new StudentSkill(resume, name, "EXTRACTED"))
                    .collect(Collectors.toList());
        }

        Set<String> studentSkillSet = studentSkills.stream()
                .map(StudentSkill::getSkillName)
                .map(String::toLowerCase)
                .collect(Collectors.toSet());

        // Get required skills for the role
        List<RoleSkill> requiredSkills = roleSkillRepository.findByRoleId(role.getId());

        List<String> matched = new ArrayList<>();
        List<String> missing = new ArrayList<>();
        int totalWeight = 0;
        int matchedWeight = 0;

        for (RoleSkill req : requiredSkills) {
            totalWeight += req.getWeight();
            if (studentSkillSet.contains(req.getSkillName().toLowerCase())) {
                matched.add(req.getSkillName());
                matchedWeight += req.getWeight();
            } else {
                missing.add(req.getSkillName());
            }
        }

        double matchPercentage = totalWeight == 0 ? 100.0 : ((double) matchedWeight / totalWeight) * 100.0;
        // Round to 1 decimal place
        matchPercentage = Math.round(matchPercentage * 10.0) / 10.0;

        return new GapReportResponse(matched, missing, matchPercentage);
    }

    public boolean containsSkill(String text, String skill) {
        if (text == null || skill == null) return false;
        String lowerText = text.toLowerCase();
        String lowerSkill = skill.toLowerCase();

        // Special symbol character matching
        if (lowerSkill.equals("c++")) {
            return lowerText.contains("c++") || lowerText.contains("cpp");
        }
        if (lowerSkill.equals("c#")) {
            return lowerText.contains("c#") || lowerText.contains("csharp") || lowerText.contains("c-sharp");
        }
        if (lowerSkill.equals(".net")) {
            return lowerText.contains(".net") || lowerText.contains("dotnet");
        }
        if (lowerSkill.equals("html5")) {
            return lowerText.contains("html5") || lowerText.contains("html");
        }
        if (lowerSkill.equals("css3")) {
            return lowerText.contains("css3") || lowerText.contains("css");
        }

        // Generic word boundary matching
        String escaped = Pattern.quote(lowerSkill);
        String regex = "\\b" + escaped + "\\b";
        try {
            Pattern pattern = Pattern.compile(regex);
            return pattern.matcher(lowerText).find();
        } catch (Exception e) {
            return lowerText.contains(lowerSkill);
        }
    }
}

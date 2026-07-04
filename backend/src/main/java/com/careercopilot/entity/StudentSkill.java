package com.careercopilot.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "student_skills")
public class StudentSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "resume_id", nullable = false)
    private Resume resume;

    @Column(name = "skill_name", nullable = false)
    private String skillName;

    @Column(name = "proficiency_source", nullable = false)
    private String proficiencySource; // e.g. "EXTRACTED"

    public StudentSkill() {
    }

    public StudentSkill(Resume resume, String skillName, String proficiencySource) {
        this.resume = resume;
        this.skillName = skillName;
        this.proficiencySource = proficiencySource;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Resume getResume() {
        return resume;
    }

    public void setResume(Resume resume) {
        this.resume = resume;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public String getProficiencySource() {
        return proficiencySource;
    }

    public void setProficiencySource(String proficiencySource) {
        this.proficiencySource = proficiencySource;
    }
}

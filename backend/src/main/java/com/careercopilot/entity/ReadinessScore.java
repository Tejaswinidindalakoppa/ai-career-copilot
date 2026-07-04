package com.careercopilot.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "readiness_scores")
public class ReadinessScore {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @Column(name = "resume_score", nullable = false)
    private Integer resumeScore;

    @Column(name = "skills_score", nullable = false)
    private Integer skillsScore;

    @Column(name = "projects_score", nullable = false)
    private Integer projectsScore;

    @Column(name = "interview_score", nullable = false)
    private Integer interviewScore;

    @Column(name = "consistency_score", nullable = false)
    private Integer consistencyScore;

    @Column(name = "overall_score", nullable = false)
    private Integer overallScore;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public ReadinessScore() {
    }

    public ReadinessScore(User user, Role role, Integer resumeScore, Integer skillsScore, Integer projectsScore, Integer interviewScore, Integer consistencyScore, Integer overallScore) {
        this.user = user;
        this.role = role;
        this.resumeScore = resumeScore;
        this.skillsScore = skillsScore;
        this.projectsScore = projectsScore;
        this.interviewScore = interviewScore;
        this.consistencyScore = consistencyScore;
        this.overallScore = overallScore;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Integer getResumeScore() {
        return resumeScore;
    }

    public void setResumeScore(Integer resumeScore) {
        this.resumeScore = resumeScore;
    }

    public Integer getSkillsScore() {
        return skillsScore;
    }

    public void setSkillsScore(Integer skillsScore) {
        this.skillsScore = skillsScore;
    }

    public Integer getProjectsScore() {
        return projectsScore;
    }

    public void setProjectsScore(Integer projectsScore) {
        this.projectsScore = projectsScore;
    }

    public Integer getInterviewScore() {
        return interviewScore;
    }

    public void setInterviewScore(Integer interviewScore) {
        this.interviewScore = interviewScore;
    }

    public Integer getConsistencyScore() {
        return consistencyScore;
    }

    public void setConsistencyScore(Integer consistencyScore) {
        this.consistencyScore = consistencyScore;
    }

    public Integer getOverallScore() {
        return overallScore;
    }

    public void setOverallScore(Integer overallScore) {
        this.overallScore = overallScore;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}

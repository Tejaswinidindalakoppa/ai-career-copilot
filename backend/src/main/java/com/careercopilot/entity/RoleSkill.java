package com.careercopilot.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "role_skills")
@IdClass(RoleSkillId.class)
public class RoleSkill {

    @Id
    @Column(name = "role_id")
    private Long roleId;

    @Id
    @Column(name = "skill_name")
    private String skillName;

    @Column(nullable = false)
    private Integer weight;

    public RoleSkill() {
    }

    public RoleSkill(Long roleId, String skillName, Integer weight) {
        this.roleId = roleId;
        this.skillName = skillName;
        this.weight = weight;
    }

    public Long getRoleId() {
        return roleId;
    }

    public void setRoleId(Long roleId) {
        this.roleId = roleId;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public Integer getWeight() {
        return weight;
    }

    public void setWeight(Integer weight) {
        this.weight = weight;
    }
}

package com.careercopilot.entity;

import java.io.Serializable;
import java.util.Objects;

public class RoleSkillId implements Serializable {

    private Long roleId;
    private String skillName;

    public RoleSkillId() {
    }

    public RoleSkillId(Long roleId, String skillName) {
        this.roleId = roleId;
        this.skillName = skillName;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof RoleSkillId)) return false;
        RoleSkillId that = (RoleSkillId) o;
        return Objects.equals(roleId, that.roleId) &&
               Objects.equals(skillName, that.skillName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(roleId, skillName);
    }
}

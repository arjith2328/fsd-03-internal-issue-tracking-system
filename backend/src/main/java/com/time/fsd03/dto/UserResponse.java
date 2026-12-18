package com.time.fsd03.dto;

import com.time.fsd03.model.Role;
import com.time.fsd03.model.User;

import java.time.Instant;

public class UserResponse {
    private String id;
    private String fullName;
    private String email;
    private Role role;
    private String department;
    private Instant createdAt;

    public static UserResponse from(User user) {
        UserResponse res = new UserResponse();
        res.id = user.getId();
        res.fullName = user.getFullName();
        res.email = user.getEmail();
        res.role = user.getRole();
        res.department = user.getDepartment();
        res.createdAt = user.getCreatedAt();
        return res;
    }

    public String getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public Role getRole() { return role; }
    public String getDepartment() { return department; }
    public Instant getCreatedAt() { return createdAt; }
}

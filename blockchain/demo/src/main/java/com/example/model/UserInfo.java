package com.example.model;

public class UserInfo {
    private String name;
    private String email;
    private long createdAt;
    private boolean verified;
    private boolean active;

    public UserInfo() {}

    public UserInfo(String name, String email, long createdAt, boolean verified, boolean active) {
        this.name = name;
        this.email = email;
        this.createdAt = createdAt;
        this.verified = verified;
        this.active = active;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public long getCreatedAt() { return createdAt; }
    public void setCreatedAt(long createdAt) { this.createdAt = createdAt; }

    public boolean isVerified() { return verified; }
    public void setVerified(boolean verified) { this.verified = verified; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}



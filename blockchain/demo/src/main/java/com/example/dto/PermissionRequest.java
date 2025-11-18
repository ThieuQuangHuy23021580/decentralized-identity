package com.example.dto;

public class PermissionRequest {
    private String userAddress;
    private String permission;

    public PermissionRequest() {}

    public PermissionRequest(String userAddress, String permission) {
        this.userAddress = userAddress;
        this.permission = permission;
    }

    public String getUserAddress() { return userAddress; }
    public void setUserAddress(String userAddress) { this.userAddress = userAddress; }

    public String getPermission() { return permission; }
    public void setPermission(String permission) { this.permission = permission; }
}



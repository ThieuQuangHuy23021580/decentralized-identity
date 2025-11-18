package com.example.dto;

public class LoginRequest {
    private String address;

    public LoginRequest() {}

    public LoginRequest(String address) {
        this.address = address;
    }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
}



package com.example.dto;

public class RegisterRequest {
    private String address;
    private String name;
    private String email;

    public RegisterRequest() {}

    public RegisterRequest(String address, String name, String email) {
        this.address = address;
        this.name = name;
        this.email = email;
    }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}



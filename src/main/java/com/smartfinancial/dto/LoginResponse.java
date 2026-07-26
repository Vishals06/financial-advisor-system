package com.smartfinancial.dto;

public class LoginResponse {

    private Long userId;
    private String fullName;
    private String email;
    private String message;
    private String token;

    public LoginResponse() {
    }

    public LoginResponse(Long userId,
                         String fullName,
                         String email,
                         String message,
                         String token) {

        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.message = message;
        this.token = token;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
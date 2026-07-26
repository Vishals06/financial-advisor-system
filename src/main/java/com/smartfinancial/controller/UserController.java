package com.smartfinancial.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.smartfinancial.dto.UserRegistrationRequest;
import com.smartfinancial.dto.UserResponse;
import com.smartfinancial.service.UserService;
import jakarta.validation.Valid;
import com.smartfinancial.dto.LoginRequest;
import com.smartfinancial.dto.LoginResponse;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse registerUser(
           @Valid @RequestBody UserRegistrationRequest request) {

        return userService.registerUser(request);
    }


    /*
=========================================================
ENDPOINT: POST /api/users/login

PURPOSE:
Authenticates a user using email and password.

REQUEST:
{
   "email": "user@gmail.com",
   "password": "password123"
}

WORKFLOW:
Client
   ↓
Controller
   ↓
UserService
   ↓
UserRepository
   ↓
Database

SUCCESS RESPONSE:
{
   "userId": 1,
   "fullName": "Vishal",
   "email": "user@gmail.com",
   "message": "Login Successful"
}

INTERVIEW KEYWORDS:
@PostMapping
@RequestBody
Validation
REST API
=========================================================
*/
@PostMapping("/login")
public ResponseEntity<LoginResponse> loginUser(
        @Valid @RequestBody LoginRequest request) {

    LoginResponse response = userService.loginUser(request);

    return ResponseEntity.ok(response);
}

}
package com.smartfinancial.service;

import com.smartfinancial.dto.LoginRequest;
import com.smartfinancial.dto.LoginResponse;
import com.smartfinancial.dto.UserRegistrationRequest;
import com.smartfinancial.dto.UserResponse;

public interface UserService {

    UserResponse registerUser(UserRegistrationRequest request);

    LoginResponse loginUser(LoginRequest request);

}
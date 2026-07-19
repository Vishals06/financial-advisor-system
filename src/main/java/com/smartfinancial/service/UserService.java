package com.smartfinancial.service;

import com.smartfinancial.dto.UserRegistrationRequest;
import com.smartfinancial.dto.UserResponse;

public interface UserService {

    UserResponse registerUser(UserRegistrationRequest request);

}
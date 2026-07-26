package com.smartfinancial.service.impl;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.smartfinancial.dto.UserRegistrationRequest;
import com.smartfinancial.dto.UserResponse;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.UserService;
import java.util.Optional;

import com.smartfinancial.entity.User;
import com.smartfinancial.exception.EmailAlreadyExistsException;
import com.smartfinancial.dto.LoginRequest;
import com.smartfinancial.dto.LoginResponse;
import com.smartfinancial.exception.InvalidCredentialsException;
import com.smartfinancial.util.JwtUtil;
@Service
public class UserServiceImpl implements UserService {

   private final UserRepository userRepository;
private final PasswordEncoder passwordEncoder;

private final JwtUtil jwtUtil;

public UserServiceImpl(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {

    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtUtil = jwtUtil;
}

    @Override
public UserResponse registerUser(UserRegistrationRequest request) {
    System.out.println("Service Method Executed");

    // Step 1: Check whether email already exists
    Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

    if (existingUser.isPresent()) {
        throw new EmailAlreadyExistsException("Email already registered.");
    }

    // Step 2: Create User Entity
 User user = new User(
        request.getFullName(),
        request.getEmail(),
        passwordEncoder.encode(request.getPassword())
);

    // Step 3: Save User into Database
    User savedUser = userRepository.save(user);

    // Step 4: Return Response DTO
    return new UserResponse(
            savedUser.getUserId(),
            savedUser.getFullName(),
            savedUser.getEmail()
    );
}

// Login Request

@Override
public LoginResponse loginUser(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() ->
                    new InvalidCredentialsException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new InvalidCredentialsException("Invalid email or password");
    }

   String token = jwtUtil.generateToken(user.getEmail());
   System.out.println("Generated Token: " + token);

LoginResponse response = new LoginResponse(
        user.getUserId(),
        user.getFullName(),
        user.getEmail(),
        "Login Successful",
        token
);

System.out.println("Response Token = " + response.getToken());

return response;
}

}

    

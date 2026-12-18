package com.time.fsd03.service;

import com.time.fsd03.dto.AuthResponse;
import com.time.fsd03.dto.LoginRequest;
import com.time.fsd03.dto.RegisterRequest;
import com.time.fsd03.dto.UserResponse;
import com.time.fsd03.exception.BadRequestException;
import com.time.fsd03.model.Role;
import com.time.fsd03.model.User;
import com.time.fsd03.repository.UserRepository;
import com.time.fsd03.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    public AuthResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("An account with this email already exists.");
        }

        // Security rule: public registration ALWAYS assigns Role.EMPLOYEE
        User user = new User(
                request.getFullName().trim(),
                email,
                passwordEncoder.encode(request.getPassword()),
                Role.EMPLOYEE,
                request.getDepartment() != null && !request.getDepartment().isBlank()
                        ? request.getDepartment().trim()
                        : "General"
        );
        User saved = userRepository.save(user);
        String token = jwtService.generateToken(saved);
        return new AuthResponse(token, UserResponse.from(saved));
    }

    public AuthResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("User not found."));

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, UserResponse.from(user));
    }

    public User getCurrentUser(String email) {
        return userRepository.findByEmail(email.toLowerCase())
                .orElseThrow(() -> new BadRequestException("Authenticated user not found."));
    }
}

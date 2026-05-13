package com.firelink.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.firelink.backend.dto.request.LoginDto;
import com.firelink.backend.dto.request.RegisterDto;
import com.firelink.backend.entity.User;
import com.firelink.backend.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5173" })
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginDto loginDto) {
        try {
            User user = authService.login(loginDto);
            return ResponseEntity
                    .ok(new AuthResponse(user.getId(), user.getEmail(), user.getName(), "Login successful", true));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new AuthResponse(null, null, null, e.getMessage(), false));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterDto registerDto) {
        try {
            User user = authService.register(registerDto);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new AuthResponse(user.getId(), user.getEmail(), user.getName(), "Registration successful",
                            true));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new AuthResponse(null, null, null, e.getMessage(), false));
        }
    }

    public static class AuthResponse {
        public Long id;
        public String email;
        public String name;
        public String message;
        public boolean success;

        public AuthResponse(Long id, String email, String name, String message, boolean success) {
            this.id = id;
            this.email = email;
            this.name = name;
            this.message = message;
            this.success = success;
        }
    }
}

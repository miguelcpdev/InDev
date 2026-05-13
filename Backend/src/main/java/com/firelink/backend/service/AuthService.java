package com.firelink.backend.service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.firelink.backend.dto.request.LoginDto;
import com.firelink.backend.dto.request.RegisterDto;
import com.firelink.backend.entity.User;
import com.firelink.backend.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User register(RegisterDto registerDto) {
        if (userRepository.existsByEmail(registerDto.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        if (!registerDto.getPassword().equals(registerDto.getRepeatedPassword())) {
            throw new RuntimeException("Passwords do not match");
        }

        User user = new User();
        user.setName(registerDto.getName());
        user.setEmail(registerDto.getEmail());
        user.setPassword(passwordEncoder.encode(registerDto.getPassword()));
        user.setCreatedAt(LocalDateTime.now());

        return userRepository.save(user);
    }

    public User login(LoginDto loginDto) {
        Optional<User> user = userRepository.findByEmail(loginDto.getEmail());

        if (user.isEmpty()) {
            throw new RuntimeException("Invalid credentials");
        }

        if (!passwordEncoder.matches(loginDto.getPassWord(), user.get().getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return user.get();
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}

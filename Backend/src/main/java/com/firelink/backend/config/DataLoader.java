package com.firelink.backend.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.firelink.backend.entity.User;
import com.firelink.backend.enumerated.Visibility;
import com.firelink.backend.repository.UserRepository;

import java.time.LocalDateTime;

@Configuration
public class DataLoader {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner loadData() {
        return args -> {
            // Create test user if it doesn't exist
            if (!userRepository.existsByEmail("test@firelink.com")) {
                User testUser = new User();
                testUser.setName("Test User");
                testUser.setEmail("test@firelink.com");
                testUser.setPassword(passwordEncoder.encode("firelink123"));
                testUser.setBio("Test user for development");
                testUser.setVisibility(Visibility.PUBLIC);
                testUser.setCreatedAt(LocalDateTime.now());

                userRepository.save(testUser);
                System.out.println("✅ Test user created: test@firelink.com / firelink123");
            }
        };
    }
}

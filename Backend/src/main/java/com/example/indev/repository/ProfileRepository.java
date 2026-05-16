package com.example.indev.repository;

import com.example.indev.domain.Profile;
import com.example.indev.domain.userAuth.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProfileRepository extends JpaRepository<Profile,Long> {
    Optional<Profile> findByUserId(Long userId);
}

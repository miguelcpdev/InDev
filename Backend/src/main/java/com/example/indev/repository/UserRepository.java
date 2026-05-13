 package com.example.indev.repository;

import com.example.indev.domain.userAuth.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Long>{
   Optional<User>findByEmail(String email);
   boolean existsByEmail(String email);
    
}
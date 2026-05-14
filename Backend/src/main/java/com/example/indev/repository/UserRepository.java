 package com.example.indev.repository;

import com.example.indev.domain.userAuth.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Long>{
   Optional<User>findByEmail(String email);
   boolean existsByEmail(String email);
   List<User> findAllByIdIn(List<Long > ids);
   Optional<User> findByName(String name);
   @Modifying(clearAutomatically = true)
   @Query("UPDATE User u SET u.points = u.points + 1000")
   void addWeeklyPointsToUsers();
}
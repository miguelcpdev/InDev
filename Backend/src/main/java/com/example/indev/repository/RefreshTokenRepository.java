package com.example.indev.repository;

import com.example.indev.domain.userAuth.RefreshToken;
import com.example.indev.domain.userAuth.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;



public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long>{
  List<RefreshToken> findAllByUserAndRevokedFalse(User user);
  Optional<RefreshToken> findByToken(String token);
  @Query("SELECT r.user.email FROM RefreshToken r WHERE r.token = ?1")
  Optional<String> findEmailByToken(String token);
}

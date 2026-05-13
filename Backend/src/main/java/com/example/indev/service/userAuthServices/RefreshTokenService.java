package com.example.indev.service.userAuthServices;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import com.example.indev.domain.userAuth.RefreshToken;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.RefreshTokenInvalidException;
import com.example.indev.repository.RefreshTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;


@Service
public class RefreshTokenService {
    @Autowired
    RefreshTokenRepository refreshTokenRepository;

    public RefreshToken createRefreshToken(User user){
        revokeAllTokens(user);
        RefreshToken token = new RefreshToken();
        token.setToken(UUID.randomUUID().toString());
        token.setUser(user);
        token.setCreatedAt(LocalDateTime.now());
        token.setExpiryDate(LocalDateTime.now().plusDays(7));
        token.setRevoked(false);
        return refreshTokenRepository.save(token);
    }
    public void revokeAllTokens(User user){
        refreshTokenRepository.findAllByUserAndRevokedFalse(user).forEach(token -> {
            token.setRevoked(true);
            refreshTokenRepository.save(token);
            }
        );
    }
     public void revokeToken(String tokenValue) {
        RefreshToken token = refreshTokenRepository.findByToken(tokenValue)
            .orElseThrow(() -> new RefreshTokenInvalidException());
        
        token.setRevoked(true);
        refreshTokenRepository.save(token);
     }
     
    public RefreshToken validateRefreshToken(String token){
        return findValidRefreshToken(token).orElseThrow(()-> new RefreshTokenInvalidException());
    }

    private Optional<RefreshToken> findValidRefreshToken(String tokenValue){
        System.out.println(tokenValue + "find valid");

        return refreshTokenRepository.findByToken(tokenValue).filter((token) -> !token.isRevoked()).filter(token -> token.getExpiryDate().isAfter(LocalDateTime.now()));
    }

    public String findEmailByToken(String tokenValue){
        return refreshTokenRepository.findEmailByToken(tokenValue).orElseThrow(()-> new UsernameNotFoundException("User not found"));
    }
}

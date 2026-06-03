package com.example.indev.service.userAuthServices;

import com.example.indev.domain.userAuth.RefreshToken;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.RefreshTokenInvalidException;
import com.example.indev.repository.RefreshTokenRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;


@Service
public class RefreshTokenService {
    @Autowired
    RefreshTokenRepository refreshTokenRepository;
    private static final long GRACE_SECONDS = 60;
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
    @Transactional
    public void revokeAllTokens(User user){
        List<RefreshToken> tokens = refreshTokenRepository.findAllByUserAndRevokedFalse(user);
        if (tokens == null || tokens.isEmpty()) {
            return;
        }
        tokens.sort((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()));
        List<RefreshToken> toRevoke = tokens.size() > 3 ? tokens.subList(3, tokens.size()) : List.of();
        toRevoke.forEach(t -> {
            t.setRevoked(true);
            t.setRevokedAt(LocalDateTime.now());
        });
        refreshTokenRepository.saveAll(toRevoke);
    }
     public void revokeToken(String tokenValue) {
        RefreshToken token = refreshTokenRepository.findByToken(tokenValue)
            .orElseThrow(RefreshTokenInvalidException::new);
        
        token.setRevoked(true);
        refreshTokenRepository.save(token);
     }
     
    public RefreshToken validateRefreshToken(String token){
        return findValidRefreshToken(token).orElseThrow(RefreshTokenInvalidException::new);
    }

    private Optional<RefreshToken> findValidRefreshToken(String tokenValue){
        return refreshTokenRepository.findByToken(tokenValue)
                .filter(token -> {
                    LocalDateTime now = LocalDateTime.now();
                    if (token.getExpiryDate().isAfter(now) && !token.isRevoked()) {
                        return true;
                    }
                    if (token.isRevoked() && token.getRevokedAt() != null) {
                        LocalDateTime graceLimit = token.getRevokedAt().plusSeconds(GRACE_SECONDS);
                        return graceLimit.isAfter(now);
                    }
                    return false;
                });
    }

    public String findEmailByToken(String tokenValue){
        return refreshTokenRepository.findEmailByToken(tokenValue).orElseThrow(()-> new UsernameNotFoundException("User not found"));
    }
}

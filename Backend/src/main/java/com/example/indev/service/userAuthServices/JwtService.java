package com.example.indev.service.userAuthServices;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.crypto.SecretKey;

import com.example.indev.domain.userAuth.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;


@PropertySource(value = "classpath:application.yml")
@Service
public class JwtService {

    @Value("${spring.jwt.secret}")
    private String jwtSecret;

    public String generateAccessToken(User user){
        Map<String, Object> claims = new HashMap<>();
        List<String> roleList = new ArrayList<>(user.getRoles());
        claims.put("roles", roleList);
        claims.put("isAdmin", roleList.contains("ADMIN"));
        System.out.println(roleList);
        return Jwts.builder()
        .claims(claims)
        .subject(user.getEmail())
        .expiration(new Date(System.currentTimeMillis() + 15 * 60 * 1000))
        .signWith(getSigningKey())
        .compact();
    }
   
    public boolean isTokenValid(String token, UserDetails user){
        try {
            String email = getEmailFromToken(token);
            return (email.equals(user.getUsername()) && !isTokenExpired(token));
        } catch (Exception e) {
           return false;
        }
    }

    public String getEmailFromToken(String token){
        return Jwts.parser()
        .verifyWith(getSigningKey())
        .build()
        .parseSignedClaims(token)
        .getPayload()
        .getSubject();
    }
    
    private boolean isTokenExpired(String token) {
        Date expirationDate = extractExpiration(token);
        return expirationDate.before(new Date()); 
    }

    private Date extractExpiration(String token) {
        Claims claims = extractAllClaims(token);
        return claims.getExpiration();
    }

    public Claims extractAllClaims(String token) {
        return Jwts.parser()
            .verifyWith(getSigningKey())  
            .build()
            .parseSignedClaims(token)
            .getPayload(); 
    }
    
    private SecretKey getSigningKey(){
        byte[] keyBytes = Decoders.BASE64.decode(jwtSecret);
        return Keys.hmacShaKeyFor(keyBytes);
    }

   
}

package com.example.indev.config;

import java.io.IOException;
import java.util.List;
import com.example.indev.service.userAuthServices.CustomUserDetails;
import com.example.indev.service.userAuthServices.CustomUserDetailsService;
import com.example.indev.service.userAuthServices.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    JwtService jwtService;
    @Autowired
    CustomUserDetailsService customUserDetailsService;


    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException{
        String authHeader = request.getHeader("Authorization");
        String jwt = extractToken(authHeader);

        if (jwt == null ){
            filterChain.doFilter(request, response);
            return;
        }
       try{ 
        Claims claims = jwtService.extractAllClaims(jwt);
        String email = claims.getSubject();
        List<String> roles = claims.get("roles", List.class);
        UserDetails userDetails = new CustomUserDetails(email, roles);
        if(jwtService.isTokenValid(jwt, userDetails)){
            System.out.println("🔍 Roles del usuario: " + userDetails.getAuthorities());
            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
            authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            SecurityContextHolder.getContext().setAuthentication(authToken);

        }
    }catch(Exception e){
    }
        filterChain.doFilter(request, response);
    }

    private String extractToken(String authHeader) {
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
        return authHeader.substring(7);
    }
    return null;
}
}
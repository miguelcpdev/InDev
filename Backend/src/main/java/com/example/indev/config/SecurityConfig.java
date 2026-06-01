package com.example.indev.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;


@Configuration
@EnableWebSecurity
public class SecurityConfig {


    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration config){
        return config.getAuthenticationManager();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(List.of("http://localhost:4200", "https://indev-platform.vercel.app/"));  // Frontend
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }


    @Bean
    SecurityFilterChain filterChain(HttpSecurity http){
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(AbstractHttpConfigurer::disable)
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint((req, res, authEx) -> {
                    res.setStatus(HttpServletResponse.SC_UNAUTHORIZED); 
                    res.setContentType("application/json");
                    res.getWriter().write("{\"error\":\"Unauthorized\"}");
                }))
            .authorizeHttpRequests(auth->auth
                    .requestMatchers("/").permitAll()
                    .requestMatchers(HttpMethod.GET, "/post").permitAll()
                    .requestMatchers(HttpMethod.PUT, "/post").authenticated()
                    .requestMatchers(HttpMethod.GET, "/project").permitAll()
                    .requestMatchers("/filtered-posts").authenticated()
                    .requestMatchers("/filtered-posts/*").permitAll()
                    .requestMatchers("/project/*/*").authenticated()
                    .requestMatchers("/project").authenticated()
                    .requestMatchers(HttpMethod.GET,"/project/*").permitAll()
                    .requestMatchers(HttpMethod.GET, "/post/**").permitAll()
                    .requestMatchers("/games").permitAll()
                    .requestMatchers("/ranking").permitAll()
                    .requestMatchers("/auth/login").permitAll()
                    .requestMatchers("/auth/logout").permitAll()
                    .requestMatchers("/auth/signup").permitAll()
                    .requestMatchers("/auth/refresh").permitAll()
                    .requestMatchers("/auth/revoke").hasAuthority("ADMIN")
                    .requestMatchers(HttpMethod.POST, "/post/**").authenticated()
                    .requestMatchers("/users/{userId}").authenticated()
                    .anyRequest().authenticated()
            )
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .formLogin(AbstractHttpConfigurer::disable)
            .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);
            
        return http.build();
    }


    @Bean
    JwtAuthenticationFilter jwtAuthenticationFilter() {
       return new JwtAuthenticationFilter();
    }
}
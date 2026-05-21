package com.example.indev.config;

import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.RequestsLimitException;
import com.example.indev.service.userAuthServices.UserService;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.servlet.HandlerExceptionResolver;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RateLimiterFilter extends OncePerRequestFilter {

    @Autowired
    UserService userService;
    @Autowired
    @Qualifier("handlerExceptionResolver")
    HandlerExceptionResolver resolver;

    private final Map<String, Bucket> cache = new ConcurrentHashMap<>();

    private Bucket createBucket(String path){

        if (path.contains("/auth/login")) {
            return Bucket.builder()
                    .addLimit(Bandwidth.simple(5, Duration.ofMinutes(1)))
                    .build();
        }

        if (path.contains("/auth/signup")) {
            return Bucket.builder()
                    .addLimit(Bandwidth.simple(5, Duration.ofMinutes(1)))
                    .build();
        }

        if (path.contains("/games")) {
            return Bucket.builder()
                    .addLimit(Bandwidth.simple(30, Duration.ofMinutes(1)))
                    .build();
        }

        if (path.contains("/posts")) {
            return Bucket.builder()
                    .addLimit(Bandwidth.simple(20, Duration.ofMinutes(1)))
                    .build();
        }

        return Bucket.builder()
                .addLimit(Bandwidth.simple(50, Duration.ofMinutes(1)))
                .build();
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();

        User user = null;
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
            user = userService.getAuthenticated();
        }

        String identifier = (user != null) ? user.getId().toString() : request.getRemoteAddr();

        String key = identifier + ":" + path;

        Bucket bucket = cache.computeIfAbsent(key, k -> createBucket(path));

        if (bucket.tryConsume(1)) {
            filterChain.doFilter(request, response);
        } else {
            resolver.resolveException(
                    request,
                    response,
                    null,
                    new RequestsLimitException()
            );

        }
    }
}


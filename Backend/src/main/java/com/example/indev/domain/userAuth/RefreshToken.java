package com.example.indev.domain.userAuth;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@NoArgsConstructor
public class RefreshToken {
    @Id
    @GeneratedValue
    private Long id;

    @Column(unique = true)
    private String token;
    @ManyToOne
    private User user;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime expiryDate;
    private LocalDateTime revokedAt;

    private boolean revoked = false;
}

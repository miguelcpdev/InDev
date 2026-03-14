package com.firelink.backend.entity;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import com.firelink.backend.enumerated.Visibility;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class User {
    @Id
    @GeneratedValue
    private Long id;

    private String name;
    @Column(unique = true)
    private String email;
    private String password;
    private String bio;

    @Enumerated
    private Visibility visibility;

    private LocalDateTime createdAt = LocalDateTime.now();

    @OneToMany(mappedBy = "user",  cascade = CascadeType.ALL)
    private Set<RefreshToken> refreshToken = new HashSet<>();

}

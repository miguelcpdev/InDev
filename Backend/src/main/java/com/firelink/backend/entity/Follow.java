package com.firelink.backend.entity;

import java.time.LocalDateTime;

import com.firelink.backend.enumerated.FollowState;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class Follow {
    @Id
    @GeneratedValue
    private Long id;

    @ManyToOne
    @JoinColumn(nullable = false)
    private User follower;
   
    @ManyToOne
    @JoinColumn(nullable = false)
    private User followed;

    @Enumerated
    @Column(nullable = false)
    private FollowState state;

    private LocalDateTime createdAt = LocalDateTime.now();

}

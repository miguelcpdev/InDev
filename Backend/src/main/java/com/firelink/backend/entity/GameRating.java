package com.firelink.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
@Table(uniqueConstraints = {
        @UniqueConstraint(
            name = "unique_rating_user_game",
            columnNames = {"user_id", "rawg_id"}
        )
    })
public class GameRating {
    @Id
    @GeneratedValue
    private Long id;
    
    @ManyToOne
    private User user;

    @Column(nullable = false)
    private String rawgId;

    @Column(length = 1000)
    private String text;

    @Column(nullable = false)
    private Integer score;

    private LocalDateTime createdAt = LocalDateTime.now();

  
}

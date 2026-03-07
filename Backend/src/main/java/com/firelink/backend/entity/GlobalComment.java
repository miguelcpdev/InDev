package com.firelink.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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

 
public class GlobalComment {
    @Id
    @GeneratedValue
    private Long id;
     
    @Column(nullable = false)
    private String rawgId;

    @ManyToOne
    @JoinColumn(nullable = false)
    private User user;

    @Column(nullable = false, length = 200)
    private String text;

    @Column(nullable = false)
    private Integer likes;

    private LocalDateTime createdAt = LocalDateTime.now();

    private Long parentId;
}
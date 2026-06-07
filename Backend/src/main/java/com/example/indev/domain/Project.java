package com.example.indev.domain;


import com.example.indev.domain.userAuth.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue
    private Long id;
    @ManyToOne
    private User owner;
    private String projectImageUrl;
    @Column(unique = true)
    private String projectName;
    private ProjectStatus projectStatus;
    @Column(columnDefinition = "TEXT")
    private String projectDescription;
    private Long points = 0L;
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "project_members",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> members = new ArrayList<>();
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> externalUrl = new ArrayList<>();
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }

    }
}

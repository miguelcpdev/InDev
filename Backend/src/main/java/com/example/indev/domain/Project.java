package com.example.indev.domain;


import com.example.indev.domain.userAuth.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue
    private Long id;
    @ManyToOne
    private User owner;
    private String projectName;
    private ProjectStatus projectStatus;
    private String projectDescription;
    private Integer points;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<User> members;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> externalUrl;
}

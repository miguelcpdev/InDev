package com.example.indev.domain;

import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
@Table(name = "posts")
public class Post {
    @Id
    @GeneratedValue
    private Long id;
    @ManyToOne
    private User user;
    @ManyToOne
    private Project project;
    private String subject;
    private  String description;
    private String textContent;
    @Enumerated(EnumType.STRING)
    private PostType postType;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> attachedFiles = new ArrayList<>();
}

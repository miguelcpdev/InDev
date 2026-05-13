package com.example.indev.domain;

import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "posts")
public class Post {
    @OneToMany
    private User user;
    @OneToMany
    private Project project;
    private String subject;
    private  String description;
    private String textContent;
    private PostType postType;
    private List<String> attachedFiles;
}

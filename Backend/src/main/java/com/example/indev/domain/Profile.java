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
@Table(name = "profiles")
public class Profile {
    @OneToOne
    private User user;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<ProfileTags> profileTags;
    private String bio;
}

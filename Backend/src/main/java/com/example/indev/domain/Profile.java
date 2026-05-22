package com.example.indev.domain;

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
@Table(name = "profiles")
public class Profile {
    @Id
    @GeneratedValue
    private Long id;
    @OneToOne
    private User user;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<ProfileTags> profileTags = new ArrayList<>();
    private String bio;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> externalUrl = new ArrayList<>();

    public List<String> getProfileTagsString() {
        List<String> tags = new ArrayList<>();
        for (ProfileTags profileTag : this.profileTags) {
            tags.add(profileTag.toString());
        }
        return tags;
    }
}

package com.example.indev.dto;

import com.example.indev.api.model.ProfileProjects;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProfileODTO {
    private Long id;
    private UserODTO user;
    private List<String> profileTags = new ArrayList<>();
    private List<ProfileProjects> projects = new ArrayList<>();
    private String bio;
    private List<String> externalUrl = new ArrayList<>();
}

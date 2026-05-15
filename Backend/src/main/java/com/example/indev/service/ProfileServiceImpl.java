package com.example.indev.service;

import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.controller.transformer.ProfileTransformer;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.domain.Profile;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.ProfileODTO;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.exceptions.UserNotFoundException;
import com.example.indev.repository.ProfileRepository;
import com.example.indev.service.userAuthServices.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfileServiceImpl implements ProfileService {
    @Autowired
    ProfileRepository profileRepository;
    @Autowired
    UserService userService;
    @Autowired
    UserTransformer userTransformer;
    @Autowired
    ProfileTransformer profileTransformer;
    @Autowired
    ProjectTransformer projectTransformer;
    @Autowired
    ProjectService projectService;

    @Override
    public ProfileODTO getProfileByUserIdToDTO (Long userId) {
        Profile profile = getProfileByUserId(userId);
        ProfileODTO profileODTO = profileTransformer.toProfileODTO(profile);
        List<Project> projectResponse = projectService.findProjectByUserId(userId);
        List<ProfileProjects> profileProjects = projectTransformer.toProfileProjectsList(projectResponse);
        if(!profileProjects.isEmpty()) {
            profileODTO.setProjects(profileProjects);
        }
        return profileODTO;

    }
    @Override
    public ProfileODTO createProfile(User user) {
        Profile profile = new Profile();
        profile.setUser(user);
        profileRepository.save(profile);
        return profileTransformer.toProfileODTO(profile);
    }

    @Override
    public ProfileODTO updateProfile( Profile newProfile) { //A cambiar por lo que llegue en el endpoint, que tendra user_id
        User user = userService.getAuthenticated();
        if(!user.getId().equals(newProfile.getUser().getId())){
            throw  new UserMismatchException(newProfile.getUser().getId().toString());
        }
        Profile profile = getProfileByUserId(user.getId());
        profile.setProfileTags(newProfile.getProfileTags());
        profile.setBio(newProfile.getBio());
        profileRepository.save(profile);
        return profileTransformer.toProfileODTO(profile);
    }

    private Profile getProfileByUserId(Long userId) {
        return  profileRepository.findByUserId(userId).orElseThrow(UserNotFoundException::new);
    }
}

package com.example.indev.service;

import com.example.indev.api.model.projects.ProjectResponse;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.domain.Favorite;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.FavoriteNotFoundException;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.repository.FavoriteRepository;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class FavoriteServiceImpl implements  FavoriteService{
    @Autowired
    FavoriteRepository favoriteRepository;
    @Autowired
    UserService userService;
    @Autowired
    ProjectService projectService;
    @Autowired
    ProjectTransformer projectTransformer;

    @Override
    public void addToFavorites(Long userId, Long projectId) {
        User user = userService.getAuthenticated();
        Project project = projectService.findByProjectId(projectId);
        if(!user.getId().equals(userId)) {
            throw new UserMismatchException(userId.toString());
        }
        Optional<Favorite> existingFavorite = favoriteRepository.findByUserIdAndProjectId(user.getId(), project.getId());
        if(existingFavorite.isEmpty()){
            Favorite favorite = new Favorite();
            favorite.setUser(user);
            favorite.setProject(project);
            favoriteRepository.save(favorite);
        }
    }

    @Override
    public void removeFromFavorites(Long userId, Long projectId) {
        User user = userService.getAuthenticated();
        Project project = projectService.findByProjectId(projectId);
        if(!user.getId().equals(userId)) {
            throw new UserMismatchException(userId.toString());
        }
        Favorite existingFavorite = favoriteRepository.findByUserIdAndProjectId(user.getId(), project.getId()).orElseThrow(
                ()-> new FavoriteNotFoundException(userId.toString(), projectId.toString())
        );
        favoriteRepository.delete(existingFavorite);
        favoriteRepository.flush();
    }

    @Transactional
    @Override
    public  List<ProjectResponse> getFavoritesToProjectResponse(Long userId){
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw  new UserMismatchException(userId.toString());
        }
        List<Favorite> favorites = getFavoritesByUserId(userId);
        List<ProjectResponse> projects = new ArrayList<>();
        favorites.forEach(favorite ->{
            ProjectResponse projectResponse= projectTransformer.toProjectResponse(favorite.getProject());
            projects.add(projectResponse);
            }
        );
        return  projects;
    }

    private List<Favorite> getFavoritesByUserId(Long userId) {
        return favoriteRepository.findByUserIdWithProjects(userId);
    }
}

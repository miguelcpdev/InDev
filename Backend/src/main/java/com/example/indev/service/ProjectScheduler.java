package com.example.indev.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class ProjectScheduler {

    @Autowired
    private ProjectService projectService;

    @Scheduled(fixedRate = 15 * 60 * 1000)
    @CacheEvict(value = "most_rated_projects", key = "'top20'")
    public void refreshMostRatedProjects() {
        projectService.findMostRatedProjects();
    }
}

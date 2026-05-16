package com.example.indev.service;


import com.example.indev.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class PointsScheduler {
    @Autowired
    UserRepository userRepository;

    @Scheduled(cron = "0 0 0 * * MON")
    @Transactional
    public void addWeeklyPoints() {
        userRepository.addWeeklyPointsToUsers();
    }
}

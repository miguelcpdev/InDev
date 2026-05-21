package com.example.indev.external;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class GameScheduler {

    @Autowired
    GameService gameService;

    @Scheduled(cron = "0 0 6 * * *")
    @CacheEvict(value = "latest_games", key = "'games'")
    public void refreshDailyGames() {
        gameService.getLatestGames();
    }}

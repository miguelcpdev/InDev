package com.example.indev.external;

import com.example.indev.external.dto.GameResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.LocalDate;

@Service
public class GameServiceImpl implements GameService {

    private  final RestClient restClient;

    @Value("${spring.games_api.api_key}")
    private String apiKey;

    public GameServiceImpl(RestClient restClient) {
        this.restClient = restClient;
    }

    @Override
    @Cacheable(value = "latest_games", key = "'games'")
    public GameResponse getLatestGames(){
        LocalDate today = LocalDate.now();
        LocalDate oneMonthAgo = today.minusMonths(1);
        String dateRange = oneMonthAgo + "," + today;
        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/games")
                        .queryParam("key", apiKey)
                        .queryParam("dates", dateRange)
                        .queryParam("ordering", "-released")
                        .build()
                )
                .retrieve()
                .body(GameResponse.class);
    }


}

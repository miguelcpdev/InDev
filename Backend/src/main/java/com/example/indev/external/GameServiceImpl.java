package com.example.indev.external;

import com.example.indev.dto.GameResponse;
import org.springframework.beans.factory.annotation.Value;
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
    public GameResponse getLatestGames(){
        LocalDate today = LocalDate.now();
        LocalDate oneMonthAgo = today.minusMonths(1);
        String dateRange = oneMonthAgo + "," + today;
        System.out.println(restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/games")
                        .queryParam("key", apiKey)
                        .queryParam("dates", dateRange)
                        .queryParam("ordering", "-released")
                        .build()
                )
                .retrieve()
                .body(GameResponse.class));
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

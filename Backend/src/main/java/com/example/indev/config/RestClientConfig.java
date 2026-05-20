package com.example.indev.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.web.client.RestClient;

@Configuration
@PropertySource(value = "classpath:application.yml")
public class RestClientConfig {
    @Value("${spring.games_api.url}")
    private String apiUrl;
    @Bean
    public RestClient restClient(){
        return RestClient.builder().baseUrl(apiUrl).build();
    }
}

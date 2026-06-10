package com.example.indev.external;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

@Service
@PropertySource(value = "classpath:application.yml")
public class SupabaseStorageService {

    @Value("${spring.supabase.url}")
    private String supabaseUrl;

    @Value("${spring.supabase.api_key}")
    private String apiKey;

    private final RestClient restClient;

    public SupabaseStorageService(RestClient restClient) {
        this.restClient = restClient;
    }

    public String uploadFile(MultipartFile file, String bucket, String fileName) {

        String path = bucket + "/" + fileName;
        restClient.post()
                .uri(supabaseUrl + path)
                .header("Authorization", "Bearer " + apiKey)
                .header("apikey", apiKey)
                .header("x-upsert", "true")
                .header("Content-Type", file.getContentType())
                .body(file.getResource())
                .retrieve()
                .toBodilessEntity();

        return supabaseUrl + "public/" + path;
    }

    public void deleteFile(String bucket, String fileName) {

        String path = bucket + "/" + fileName;

        restClient.delete()
                .uri(supabaseUrl + path)
                .header("Authorization", "Bearer " + apiKey)
                .header("apikey", apiKey)
                .retrieve()
                .toBodilessEntity();
    }


}

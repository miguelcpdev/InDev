package com.firelink.backend.dto.common;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameDto {
    private String rawgId; //RAWG: id
    private String title; //RAWG: name
    private Double playtime; //RAWG: playtime
    private String urlImage; //RAWG: background_image
    private String released; //RAWG: released (game details)
    private String description; //RAWG: description (game details)
}

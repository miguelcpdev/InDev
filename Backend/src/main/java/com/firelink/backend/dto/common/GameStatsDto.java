package com.firelink.backend.dto.common;

import java.util.HashMap;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameStatsDto {
    private String rawgId;
    private Integer lowScores;
    private Integer avgScore;
    private Integer perfectScores;
    private Integer totalRatings;
    private Map<Integer, Integer> ratingDistribution = new HashMap<>(); //1: 1000, 2: 4123, 3:123...
}

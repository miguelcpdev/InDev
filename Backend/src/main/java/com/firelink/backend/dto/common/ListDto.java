package com.firelink.backend.dto.common;

import com.firelink.backend.enumerated.ListVisibility;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ListDto {
    private Long id;
    private String listName;
    private String listImageUrl;
    private Integer totalGames;
    private ListVisibility visibility;
}

package com.example.indev.controller.transformer;

import com.example.indev.api.model.NewGamesResponse;
import com.example.indev.controller.transformer.mapper.GameMapper;
import com.example.indev.external.dto.GameODTO;
import com.example.indev.external.dto.GameResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GameTransformer {
    @Autowired
    GameMapper gameMapper;

    public NewGamesResponse toNewGameResponse(GameODTO gameODTO){
        NewGamesResponse newGamesResponse = gameMapper.toNewGamesResponse(gameODTO);
        if (gameODTO.getBackgroundImage() != null && !gameODTO.getBackgroundImage().isBlank()){
            newGamesResponse.setBackgroundImage(gameODTO.getBackgroundImage());
        }
        return newGamesResponse;
    }
    public List<NewGamesResponse> toNewGameResponseList(GameResponse gameResponse){
        List<NewGamesResponse> result = new ArrayList<>();
        for (GameODTO game : gameResponse.getResults()){
            result.add(toNewGameResponse(game));
        }
        return result;
    }
}

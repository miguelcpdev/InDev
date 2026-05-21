package com.example.indev.controller;

import com.example.indev.api.GamesApi;
import com.example.indev.api.model.NewGamesResponse;
import com.example.indev.controller.transformer.GameTransformer;
import com.example.indev.external.dto.GameResponse;
import com.example.indev.external.GameService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class GameController implements GamesApi {
    @Autowired
    GameService gameService;
    @Autowired
    GameTransformer gameTransformer;

    @Override
    public ResponseEntity<List<NewGamesResponse>> getLastGames() {
        GameResponse gameResponse = gameService.getLatestGames();
        List<NewGamesResponse> response = gameTransformer.toNewGameResponseList(gameResponse);
        return ResponseEntity.ok(response);
    }
}

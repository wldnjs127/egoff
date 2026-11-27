package com.egoff.domain.film.controller;

import com.egoff.domain.film.dto.FilmDetailResponse;
import com.egoff.domain.film.dto.FilmListResponse;
import com.egoff.domain.film.service.FilmService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/films")
@CrossOrigin(origins = {"${FRONTEND_ORIGIN:http://localhost:5173}", "http://127.0.0.1:5173"})
public class FilmController {
    private final FilmService service;

    public FilmController(FilmService service) { this.service = service; }

    @GetMapping
    public List<FilmListResponse> getFilms(@RequestParam(name = "editionNumber", required = false) Integer editionNumber) {
        return service.getFilms(editionNumber);
    }

    @GetMapping("/{id}")
    public FilmDetailResponse getFilm(@PathVariable("id") Long id) { return service.getFilm(id); }
}

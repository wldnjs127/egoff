package com.egoff.domain.film.dto;

public record FilmListResponse(Long id, Integer editionNumber, String title, String director,
        Integer productionYear, String posterUrl, String stillImageUrl, String section) {
}

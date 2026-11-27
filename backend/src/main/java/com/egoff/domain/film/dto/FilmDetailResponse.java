package com.egoff.domain.film.dto;

import com.egoff.domain.screening.dto.FilmScreeningResponse;
import java.util.List;

public record FilmDetailResponse(Long id, Integer editionNumber, String title, String director,
        String country, Integer productionYear, Integer runtime, String synopsis,
        String posterUrl, String stillImageUrl, String section, List<FilmScreeningResponse> screenings) {
}

package com.egoff.domain.screening.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public record ScreeningSessionResponse(Integer sessionNumber, LocalDate screeningDate,
        LocalTime startTime, LocalTime endTime, String venue, List<ScreeningFilm> films) {

    public record ScreeningFilm(Long id, String title, Integer screeningOrder) {
    }
}

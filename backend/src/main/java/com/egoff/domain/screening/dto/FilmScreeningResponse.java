package com.egoff.domain.screening.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public record FilmScreeningResponse(Integer sessionNumber, LocalDate screeningDate,
        LocalTime startTime, LocalTime endTime) {
}

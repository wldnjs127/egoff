package com.egoff.domain.festival.dto;

import java.time.LocalDate;

public record FestivalDetailResponse(
        Integer editionNumber, Integer year, String title, String slogan,
        String description, String posterUrl, LocalDate startDate, LocalDate endDate,
        String venue) {
}

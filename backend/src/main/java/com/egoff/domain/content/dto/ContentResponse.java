package com.egoff.domain.content.dto;

public record ContentResponse(Long id, String category, String title, String description,
        String thumbnailUrl, String externalUrl) {
}

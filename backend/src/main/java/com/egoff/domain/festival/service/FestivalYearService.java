package com.egoff.domain.festival.service;

import com.egoff.domain.festival.dto.FestivalDetailResponse;
import com.egoff.domain.festival.dto.FestivalListResponse;
import com.egoff.domain.festival.repository.FestivalYearRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class FestivalYearService {

    private final FestivalYearRepository repository;
    private final String assetsBaseUrl;

    public FestivalYearService(FestivalYearRepository repository,
            @Value("${ASSETS_BASE_URL:}") String assetsBaseUrl) {
        this.repository = repository;
        this.assetsBaseUrl = assetsBaseUrl == null ? "" : assetsBaseUrl.strip().replaceAll("/+$", "");
    }

    public List<FestivalListResponse> getFestivals() {
        return repository.findAllByOrderByEditionNumberDesc().stream()
                .map(festival -> new FestivalListResponse(festival.getEditionNumber(),
                        festival.getYear(), posterUrl(festival.getPoster())))
                .toList();
    }

    public FestivalDetailResponse getFestival(Integer editionNumber) {
        var festival = repository.findByEditionNumber(editionNumber)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "영화제 정보를 찾을 수 없습니다."));
        return new FestivalDetailResponse(festival.getEditionNumber(), festival.getYear(),
                festival.getTitle(), festival.getSlogan(), festival.getDescription(),
                posterUrl(festival.getPoster()), festival.getStartDate(), festival.getEndDate(),
                festival.getVenue());
    }

    private String posterUrl(String objectKey) {
        if (assetsBaseUrl.isBlank() || objectKey == null || objectKey.isBlank()) {
            return null;
        }
        String key = objectKey.strip().replaceAll("^/+", "");
        return key.isEmpty() ? null : assetsBaseUrl + "/" + key;
    }
}

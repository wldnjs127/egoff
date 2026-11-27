package com.egoff.domain.film.service;

import com.egoff.domain.film.dto.FilmDetailResponse;
import com.egoff.domain.film.dto.FilmListResponse;
import com.egoff.domain.film.repository.FilmRepository;
import com.egoff.domain.screening.repository.ScreeningSessionRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class FilmService {
    private final FilmRepository repository;
    private final ScreeningSessionRepository sessions;
    private final String assetsBaseUrl;

    public FilmService(FilmRepository repository, ScreeningSessionRepository sessions,
            @Value("${ASSETS_BASE_URL:}") String assetsBaseUrl) {
        this.repository = repository;
        this.sessions = sessions;
        this.assetsBaseUrl = assetsBaseUrl == null ? "" : assetsBaseUrl.strip().replaceAll("/+$", "");
    }

    public List<FilmListResponse> getFilms(Integer editionNumber) {
        var films = editionNumber == null ? repository.findAllForArchive()
                : repository.findByFestivalYear_EditionNumberOrderByIdAsc(editionNumber);
        return films.stream().map(film -> new FilmListResponse(film.getId(),
                film.getFestivalYear().getEditionNumber(), film.getTitle(), film.getDirector(),
                film.getProductionYear(), assetUrl(film.getPoster()), assetUrl(film.getStillImage()),
                film.getSection())).toList();
    }

    public FilmDetailResponse getFilm(Long id) {
        var film = repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "상영작 정보를 찾을 수 없습니다."));
        return new FilmDetailResponse(film.getId(), film.getFestivalYear().getEditionNumber(),
                film.getTitle(), film.getDirector(), film.getCountry(), film.getProductionYear(),
                film.getRuntime(), film.getSynopsis(), assetUrl(film.getPoster()),
                assetUrl(film.getStillImage()), film.getSection(), sessions.findFilmSchedule(id));
    }

    private String assetUrl(String objectKey) {
        if (assetsBaseUrl.isBlank() || objectKey == null || objectKey.isBlank()) return null;
        String key = objectKey.strip().replaceAll("^/+", "");
        return key.isEmpty() ? null : assetsBaseUrl + "/" + key;
    }
}

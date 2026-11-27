package com.egoff.domain.film.service;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.egoff.domain.festival.entity.FestivalYear;
import com.egoff.domain.film.entity.Film;
import com.egoff.domain.film.repository.FilmRepository;
import com.egoff.domain.screening.dto.FilmScreeningResponse;
import com.egoff.domain.screening.repository.ScreeningSessionRepository;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

class FilmServiceTest {
    private final FilmRepository repository = mock(FilmRepository.class);
    private final ScreeningSessionRepository sessions = mock(ScreeningSessionRepository.class);

    @Test
    void emptyListsAreSuccessfulForAllAndSelectedEditions() {
        when(repository.findAllForArchive()).thenReturn(List.of());
        when(repository.findByFestivalYear_EditionNumberOrderByIdAsc(6)).thenReturn(List.of());
        var service = new FilmService(repository, sessions, "");
        assertThat(service.getFilms(null)).isEmpty();
        assertThat(service.getFilms(6)).isEmpty();
        verify(repository).findByFestivalYear_EditionNumberOrderByIdAsc(6);
    }

    @Test
    void detailMapsForeignKeyEditionAndBothPublicImageUrls() {
        var film = mock(Film.class);
        var festival = mock(FestivalYear.class);
        when(festival.getEditionNumber()).thenReturn(6);
        when(film.getFestivalYear()).thenReturn(festival);
        when(film.getId()).thenReturn(10L);
        when(film.getRuntime()).thenReturn(null);
        when(film.getPoster()).thenReturn("/posters/test.jpg");
        when(film.getStillImage()).thenReturn("//stills/test.jpg");
        when(repository.findById(10L)).thenReturn(Optional.of(film));
        when(repository.findAllForArchive()).thenReturn(List.of(film));
        var screening = new FilmScreeningResponse(1, LocalDate.of(2026, 11, 28),
                LocalTime.of(13, 0), LocalTime.of(15, 0));
        when(sessions.findFilmSchedule(10L)).thenReturn(List.of(screening));
        var service = new FilmService(repository, sessions, "https://assets.example.test///");
        var detail = service.getFilm(10L);
        assertThat(detail.editionNumber()).isEqualTo(6);
        assertThat(detail.posterUrl()).isEqualTo("https://assets.example.test/posters/test.jpg");
        assertThat(detail.stillImageUrl()).isEqualTo("https://assets.example.test/stills/test.jpg");
        assertThat(detail.synopsis()).isNull();
        assertThat(detail.runtime()).isNull();
        assertThat(detail.screenings()).containsExactly(screening);
        assertThat(service.getFilms(null).getFirst().id()).isEqualTo(10L);
        assertThat(new FilmService(repository, sessions, "").getFilm(10L).posterUrl()).isNull();
        when(film.getPoster()).thenReturn("  ");
        when(film.getStillImage()).thenReturn(null);
        assertThat(service.getFilm(10L).posterUrl()).isNull();
        assertThat(service.getFilm(10L).stillImageUrl()).isNull();
    }

    @Test
    void absentFilmReturns404() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> new FilmService(repository, sessions, "").getFilm(99L))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        error -> assertThat(error.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND));
    }
}

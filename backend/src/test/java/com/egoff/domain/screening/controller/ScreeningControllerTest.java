package com.egoff.domain.screening.controller;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.egoff.domain.festival.entity.FestivalYear;
import com.egoff.domain.festival.repository.FestivalYearRepository;
import com.egoff.domain.film.entity.Film;
import com.egoff.domain.screening.entity.Screening;
import com.egoff.domain.screening.entity.ScreeningSession;
import com.egoff.domain.screening.repository.ScreeningSessionRepository;
import com.egoff.domain.screening.service.ScreeningService;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

class ScreeningControllerTest {

    private final FestivalYearRepository festivals = mock(FestivalYearRepository.class);
    private final ScreeningSessionRepository sessions = mock(ScreeningSessionRepository.class);
    private final MockMvc mvc = MockMvcBuilders
            .standaloneSetup(new ScreeningController(new ScreeningService(festivals, sessions)))
            .build();

    @Test
    void returnsSessionAndFilmInformation() throws Exception {
        registerFestival(6, 60L);
        var session = mock(ScreeningSession.class);
        var screening = mock(Screening.class);
        var film = mock(Film.class);
        when(sessions.findSchedule(60L)).thenReturn(List.of(session));
        when(session.getSessionNumber()).thenReturn(1);
        when(session.getScreeningDate()).thenReturn(LocalDate.of(2026, 11, 28));
        when(session.getStartTime()).thenReturn(LocalTime.of(13, 0));
        when(session.getEndTime()).thenReturn(LocalTime.of(15, 0));
        when(session.getVenue()).thenReturn("Test venue");
        when(session.getScreenings()).thenReturn(List.of(screening));
        when(screening.getFilm()).thenReturn(film);
        when(screening.getScreeningOrder()).thenReturn(1);
        when(film.getId()).thenReturn(12L);
        when(film.getTitle()).thenReturn("Test film");

        mvc.perform(get("/api/festivals/6/screenings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].sessionNumber").value(1))
                .andExpect(jsonPath("$[0].screeningDate").value("2026-11-28"))
                .andExpect(jsonPath("$[0].startTime").value("13:00:00"))
                .andExpect(jsonPath("$[0].endTime").value("15:00:00"))
                .andExpect(jsonPath("$[0].venue").value("Test venue"))
                .andExpect(jsonPath("$[0].films[0].id").value(12))
                .andExpect(jsonPath("$[0].films[0].title").value("Test film"))
                .andExpect(jsonPath("$[0].films[0].screeningOrder").value(1));
    }

    @Test
    void distinguishesEmptySchedulesFromMissingFestivals() throws Exception {
        registerFestival(5, 50L);
        when(sessions.findSchedule(50L)).thenReturn(List.of());
        mvc.perform(get("/api/festivals/5/screenings"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));
        mvc.perform(get("/api/festivals/99/screenings")).andExpect(status().isNotFound());
    }

    private void registerFestival(int edition, long id) {
        var festival = mock(FestivalYear.class);
        when(festival.getId()).thenReturn(id);
        when(festivals.findByEditionNumber(edition)).thenReturn(Optional.of(festival));
    }
}

package com.egoff.domain.festival.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.egoff.domain.festival.entity.FestivalYear;
import com.egoff.domain.festival.repository.FestivalYearRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

class FestivalYearServiceTest {
    private final FestivalYearRepository repository = mock(FestivalYearRepository.class);

    @Test
    void listPreservesRepositoryOrderAndJoinsPosterPaths() {
        var later = mock(FestivalYear.class);
        var earlier = mock(FestivalYear.class);
        when(later.getEditionNumber()).thenReturn(5);
        when(later.getYear()).thenReturn(2025);
        when(later.getPoster()).thenReturn("/posters/sample.jpg");
        when(earlier.getEditionNumber()).thenReturn(2);
        when(repository.findAllByOrderByEditionNumberDesc()).thenReturn(List.of(later, earlier));

        var result = new FestivalYearService(repository, "https://assets.example.test///").getFestivals();

        assertThat(result).extracting("editionNumber").containsExactly(5, 2);
        assertThat(result.getFirst().posterUrl()).isEqualTo("https://assets.example.test/posters/sample.jpg");
        assertThat(result.get(1).posterUrl()).isNull();
        verify(repository).findAllByOrderByEditionNumberDesc();
    }

    @Test
    void detailMapsContentAndNullableFields() {
        var entity = mock(FestivalYear.class);
        when(entity.getEditionNumber()).thenReturn(2);
        when(entity.getTitle()).thenReturn("테스트 전용 영화제");
        when(entity.getStartDate()).thenReturn(LocalDate.of(2022, 1, 1));
        when(repository.findByEditionNumber(2)).thenReturn(Optional.of(entity));

        var result = new FestivalYearService(repository, "").getFestival(2);

        assertThat(result.title()).isEqualTo("테스트 전용 영화제");
        assertThat(result.startDate()).isEqualTo(LocalDate.of(2022, 1, 1));
        assertThat(result.endDate()).isNull();
        assertThat(result.posterUrl()).isNull();
    }

    @Test
    void missingEditionReturnsNotFound() {
        when(repository.findByEditionNumber(99)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> new FestivalYearService(repository, "").getFestival(99))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        exception -> assertThat(exception.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND));
    }

    @Test
    void absentBaseOrObjectKeyNeverCreatesAnAddress() {
        var entity = mock(FestivalYear.class);
        when(repository.findAllByOrderByEditionNumberDesc()).thenReturn(List.of(entity));
        when(entity.getPoster()).thenReturn("posters/sample.jpg");
        for (String base : new String[] {null, "", "  ", "/"}) {
            assertThat(new FestivalYearService(repository, base).getFestivals().getFirst().posterUrl()).isNull();
        }
        for (String key : new String[] {null, "", "  ", "///"}) {
            when(entity.getPoster()).thenReturn(key);
            assertThat(new FestivalYearService(repository, "https://assets.example.test")
                    .getFestivals().getFirst().posterUrl()).isNull();
        }
    }
}

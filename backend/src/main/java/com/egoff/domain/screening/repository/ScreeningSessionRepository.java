package com.egoff.domain.screening.repository;

import com.egoff.domain.screening.dto.FilmScreeningResponse;
import com.egoff.domain.screening.entity.ScreeningSession;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ScreeningSessionRepository extends JpaRepository<ScreeningSession, Long> {

    @Query("""
            select s from ScreeningSession s
            left join fetch s.screenings screening
            left join fetch screening.film
            where s.festivalYear.id = :festivalId
            order by s.screeningDate, s.sessionNumber
            """)
    List<ScreeningSession> findSchedule(@Param("festivalId") Long festivalId);

    @Query("""
            select distinct new com.egoff.domain.screening.dto.FilmScreeningResponse(
                s.sessionNumber, s.screeningDate, s.startTime, s.endTime)
            from Screening screening join screening.session s
            where screening.film.id = :filmId
            order by s.screeningDate, s.sessionNumber
            """)
    List<FilmScreeningResponse> findFilmSchedule(@Param("filmId") Long filmId);
}

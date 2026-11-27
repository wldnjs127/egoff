package com.egoff.domain.screening.service;

import com.egoff.domain.festival.repository.FestivalYearRepository;
import com.egoff.domain.screening.dto.ScreeningSessionResponse;
import com.egoff.domain.screening.dto.ScreeningSessionResponse.ScreeningFilm;
import com.egoff.domain.screening.entity.ScreeningSession;
import com.egoff.domain.screening.repository.ScreeningSessionRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class ScreeningService {

    private final FestivalYearRepository festivals;
    private final ScreeningSessionRepository sessions;

    public ScreeningService(FestivalYearRepository festivals, ScreeningSessionRepository sessions) {
        this.festivals = festivals;
        this.sessions = sessions;
    }

    public List<ScreeningSessionResponse> getSchedule(Integer editionNumber) {
        var festival = festivals.findByEditionNumber(editionNumber)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "영화제 정보를 찾을 수 없습니다."));
        return sessions.findSchedule(festival.getId()).stream().map(ScreeningService::toResponse).toList();
    }

    private static ScreeningSessionResponse toResponse(ScreeningSession session) {
        var films = session.getScreenings().stream()
                .map(screening -> new ScreeningFilm(screening.getFilm().getId(),
                        screening.getFilm().getTitle(), screening.getScreeningOrder()))
                .toList();
        return new ScreeningSessionResponse(session.getSessionNumber(), session.getScreeningDate(),
                session.getStartTime(), session.getEndTime(), session.getVenue(), films);
    }
}

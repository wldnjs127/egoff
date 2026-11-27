package com.egoff.domain.screening.entity;

import com.egoff.domain.festival.entity.FestivalYear;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Entity
@Table(name = "screening_session")
public class ScreeningSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "festival_year_id", nullable = false)
    private FestivalYear festivalYear;

    @Column(name = "session_number", nullable = false)
    private Integer sessionNumber;

    @Column(name = "screening_date", nullable = false)
    private LocalDate screeningDate;

    @Column(name = "start_time", nullable = false)
    private LocalTime startTime;

    @Column(name = "end_time", nullable = false)
    private LocalTime endTime;

    @Column(name = "venue")
    private String venue;

    @OneToMany(mappedBy = "session", fetch = FetchType.LAZY)
    @OrderBy("screeningOrder ASC")
    private List<Screening> screenings;

    protected ScreeningSession() {
    }

    public Integer getSessionNumber() { return sessionNumber; }
    public LocalDate getScreeningDate() { return screeningDate; }
    public LocalTime getStartTime() { return startTime; }
    public LocalTime getEndTime() { return endTime; }
    public String getVenue() { return venue; }
    public List<Screening> getScreenings() { return screenings; }
}

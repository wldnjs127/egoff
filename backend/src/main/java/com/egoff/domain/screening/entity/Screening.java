package com.egoff.domain.screening.entity;

import com.egoff.domain.film.entity.Film;
import jakarta.persistence.*;

@Entity
@Table(name = "screening")
public class Screening {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "session_id", nullable = false)
    private ScreeningSession session;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "film_id", nullable = false)
    private Film film;

    @Column(name = "screening_order", nullable = false)
    private Integer screeningOrder;

    protected Screening() {
    }

    public Film getFilm() { return film; }
    public Integer getScreeningOrder() { return screeningOrder; }
}
